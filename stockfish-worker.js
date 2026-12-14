// Stockfish ASM-JS worker. Try two independent CDNs for reliability.
try {
  importScripts('https://unpkg.com/stockfish@19.0.1/stockfish-19-asm.js');
} catch (e) {
  try {
    importScripts('https://cdn.jsdelivr.net/npm/stockfish@19.0.1/stockfish-19-asm.js');
  } catch (e2) {
    self.postMessage('ENGINE_LOAD_ERROR: ' + (e2 && e2.message ? e2.message : 'CDN unavailable'));
  }
}
