// The sound of the engine on the browser's audio thread. WebMixer.cpp has the mix. The engine's module (WorkletBackend)
// starts this processor, and each message is a row of commands for the mixer. Its reports go back the same way.

/** A report each 40 ms: that is often for a meter, and the engine decodes music seconds ahead. */
const kReportsPerSecond = 25;

class OpenEngineMixer extends AudioWorkletProcessor {
    constructor({ processorOptions: { wasm, maxVoices, maxListeners } }) {
        super();
        const module = new WebAssembly.Module(wasm), imports = {};
        // The module only tells that its memory grew.
        for (const { module: from, name } of WebAssembly.Module.imports(module)) (imports[from] ??= {})[name] = () => 0;
        this.mixer = new WebAssembly.Instance(module, imports).exports;
        this.mixer._initialize();
        if (!this.mixer.OpenMixer(sampleRate, maxVoices, maxListeners)) throw new Error('the mixer did not open');
        this.framesUntilReport = 0;
        this.port.onmessage = ({ data }) => this.run(data);
    }

    run(commands) {
        const { memory, CommandBuffer, RunCommands } = this.mixer, place = CommandBuffer(commands.byteLength);
        new Uint8Array(memory.buffer, place, commands.byteLength).set(new Uint8Array(commands));
        RunCommands(commands.byteLength);
    }

    process(inputs, [[left, right]]) {
        const { memory, Mix } = this.mixer, frames = left.length, place = Mix(frames);
        // The memory has a new buffer after a growth.
        if (this.samples?.buffer !== memory.buffer) this.samples = new Float32Array(memory.buffer);
        left.set(this.samples.subarray(place / 4, place / 4 + frames));
        right.set(this.samples.subarray(place / 4 + frames, place / 4 + 2 * frames));
        this.framesUntilReport -= frames;
        if (this.framesUntilReport <= 0) this.report();
        return true;
    }

    report() {
        const { memory, WriteReport, GetReport } = this.mixer, bytes = WriteReport();
        this.framesUntilReport = sampleRate / kReportsPerSecond;
        if (bytes === 0) return;
        const report = new Uint8Array(memory.buffer, GetReport(), bytes).slice();
        this.port.postMessage(report, [report.buffer]);
    }
}

registerProcessor('openengine-mixer', OpenEngineMixer);
