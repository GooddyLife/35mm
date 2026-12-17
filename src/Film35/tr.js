// Horizonte contributors 2026-12-17 · GPL-2.0
module.exports = text => typeof window !== 'undefined' && window.HzText ? window.HzText(text) : text;
