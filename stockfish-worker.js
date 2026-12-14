// Stockfish 19.0.2 ASM-JS worker. The package's published browser files are under /bin.
try {
  importScripts('https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-asm.js');
} catch (e) {
  try {
    importScripts('https://unpkg.com/stockfish@19.0.2/bin/stockfish-19-asm.js');
  } catch (e2) {
    self.postMessage('ENGINE_LOAD_ERROR: ' + (e2 && e2.message ? e2.message : 'Both Stockfish CDNs failed'));
  }
}
