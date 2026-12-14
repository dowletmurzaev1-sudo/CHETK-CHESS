// Load official Stockfish 19 ASM-JS release. This build is single-threaded and needs no WASM.
try {
  importScripts('https://github.com/nmrugg/stockfish.js/releases/download/v19.0.1/stockfish-19-asm.js');
} catch (e) {
  try {
    importScripts('https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/stockfish-19-asm.js');
  } catch (e2) {
    self.postMessage('ENGINE_LOAD_ERROR: ' + (e2 && e2.message ? e2.message : 'CDN unavailable'));
  }
}
