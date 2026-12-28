// Cross-origin isolation (COI), which the threaded engine needs, for a host that cannot send response
// headers. A page loads this file as a script, first in its <head>:
//
//     <script src="../../coi-serviceworker.js"></script>
//
// The script registers this same file as a service worker and reloads the page once. The worker adds the
// two isolation headers to the pages and the worker scripts of its folder and the folders below it. It
// leaves every other request to the browser, because a browser stores compiled WebAssembly only for a
// response that the network gave. data-embedder-policy="credentialless" on the <script> tag also lets the
// page show files of other sites that send no Cross-Origin-Resource-Policy, in the browsers that know it.
(() => {
    'use strict';

    // Cross-Origin-Embedder-Policy's values that isolate a page. Every browser knows the first, the default.
    const kPolicies = ['require-corp', 'credentialless'];
    // The other policy is part of the worker's address: a worker that the browser stops and starts again
    // keeps nothing else.
    const kPolicyParameter = 'embedder-policy';
    // Set in the page's session while it reloads, so that a reload that did not help is not repeated.
    const kReloadMark = 'coi-serviceworker-reloaded';

    /** The answer of the network to `request`, with the isolation headers. */
    async function fetchIsolated(request, policy) {
        const response = await fetch(request);
        // A redirected page has an opaque answer of status 0, which the browser follows as it is.
        if (response.status === 0)
            return response;
        const headers = new Headers(response.headers);
        headers.set('Cross-Origin-Opener-Policy', 'same-origin');
        headers.set('Cross-Origin-Embedder-Policy', policy);
        return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    }

    function runWorker() {
        const policy = new URL(self.location.href).searchParams.get(kPolicyParameter) ?? kPolicies[0];
        self.addEventListener('install', () => self.skipWaiting());
        self.addEventListener('fetch', (event) => {
            const { mode, destination } = event.request;
            // A frame is a page too: its request also has the mode 'navigate'.
            if (mode === 'navigate' || destination === 'worker' || destination === 'sharedworker')
                event.respondWith(fetchIsolated(event.request, policy));
        });
    }

    /** Resolves when the newest worker of a registration answers for the pages that load from now on. */
    function whenActive({ installing, waiting, active }) {
        const worker = installing ?? waiting ?? active;
        return new Promise((resolve, reject) => {
            const check = () => {
                if (worker.state === 'activated')
                    resolve();
                else if (worker.state === 'redundant')
                    reject(new Error('the browser dropped the service worker before it started. Load the page again.'));
            };
            worker.addEventListener('statechange', check);
            check();
        });
    }

    /** Why a page that its worker answered for is not isolated. */
    function whyNotIsolated(policy) {
        if (window.top !== window)
            return 'it is in a frame. The outer page must be isolated too, and its <iframe> needs allow="cross-origin-isolated".';
        if (policy !== kPolicies[0])
            return `this browser does not isolate a page with data-embedder-policy="${policy}". Leave the attribute out for ${kPolicies[0]}, which every browser knows.`;
        return 'the browser did not use the headers that the service worker added.';
    }

    /** Isolates the page that holds `script`, with one reload; rejects with the reason when it cannot. */
    async function isolatePage(script) {
        if (!script?.src)
            throw new Error('it runs without an address of its own. Load it with <script src="..."></script>, not inline, without type="module" and not from another script.');
        const policy = script.dataset.embedderPolicy ?? kPolicies[0];
        if (!kPolicies.includes(policy))
            throw new Error(`data-embedder-policy="${policy}" does not isolate a page. Use ${kPolicies.join(' or ')}, or leave the attribute out for ${kPolicies[0]}.`);
        const address = new URL(script.src);
        if (policy !== kPolicies[0])
            address.searchParams.set(kPolicyParameter, policy);

        const controller = navigator.serviceWorker?.controller;
        // The page's own headers isolate it, unless this file's worker did it with another policy.
        const [file, controllerFile] = [script.src, controller?.scriptURL].map((url) => url?.split('?')[0]);
        if (window.crossOriginIsolated && controllerFile !== file)
            return;
        if (!navigator.serviceWorker)
            throw new Error('the browser gives this page no service worker. The page needs https or localhost, and some private windows have none.');

        // The mark counts for this load alone, whatever the load finds.
        const reloaded = sessionStorage.getItem(kReloadMark);
        sessionStorage.removeItem(kReloadMark);
        if (controller?.scriptURL === address.href) {
            if (!window.crossOriginIsolated)
                throw new Error(whyNotIsolated(policy));
            return;
        }
        const folder = new URL('./', script.src).href;
        if (!location.href.startsWith(folder))
            throw new Error(`the script is served from ${folder}, which does not hold ${location.href}. Serve it from the folder of the page, or from one above it.`);
        await whenActive(await navigator.serviceWorker.register(address.href));
        if (reloaded)
            throw new Error('the page was reloaded, but not through the service worker. Switch off "Bypass for network" in the developer tools.');
        sessionStorage.setItem(kReloadMark, 'yes');
        location.reload();
    }

    if (typeof window === 'undefined')
        runWorker();
    else
        isolatePage(document.currentScript).catch((error) => console.warn(`coi-serviceworker.js cannot isolate this page: ${error.message}`));
})();
