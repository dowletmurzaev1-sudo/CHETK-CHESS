// Load the Stockfish 19 ASM-JS build from the package's published bin directory.
try {
  importScripts('https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/stockfish-19-asm.js');
} catch (e) {
  try {
    importScripts('https://unpkg.com/stockfish@19.0.1/bin/stockfish-19-asm.js');
  } catch (e2) {
    self.postMessage('ENGINE_LOAD_ERROR: ' + (e2 && e2.message ? e2.message : 'CDN unavailable'));
  }
}
