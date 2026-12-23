import {access, cp, mkdir, readFile} from "node:fs/promises";
import {resolve} from "node:path";
import {fileURLToPath} from "node:url";

const source = process.argv[2]
    ? resolve(process.argv[2])
    : fileURLToPath(new URL("../../auto-mosaic/dist/auto-mosaic/", import.meta.url));
const destination = fileURLToPath(new URL("../public/auto-mosaic/", import.meta.url));

const required = [
    "auto-mosaic.js", "worker.js", "core.js", "core_bg.wasm", "style.css",
    "index.html", "icon.svg", "snippets", "LICENSE", "SeetaFace-LICENSE",
];

try {
    await Promise.all(required.map(file => access(resolve(source, file))));
    const wasm = await readFile(resolve(source, "core_bg.wasm"));
    if (!wasm.subarray(0, 4).equals(Buffer.from([0, 97, 115, 109]))) {
        throw new Error("core_bg.wasm is not a WebAssembly module");
    }
} catch (error) {
    console.error(`Cannot sync Auto Mosaic from ${source}. Run ./build-web.sh in the Auto Mosaic repository first.`, error);
    process.exit(1);
}

await mkdir(destination, {recursive: true});
await cp(source, destination, {recursive: true});
console.log(`Synced Auto Mosaic to ${destination}`);
