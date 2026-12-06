(() => {
  'use strict';
  const DEFAULT_SPEED = 150;
  const DEFAULT_DELAY = 1000;
  const MAX_TIMER_DELAY = 2147483647;
  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null;
  function parseDuration(value, fallback) {
    if (value === undefined || value.trim() === '') {
      return fallback;
    }
    const milliseconds = Number(value);
    if (!Number.isFinite(milliseconds) || milliseconds < 0 || milliseconds > MAX_TIMER_DELAY) {
      return fallback;
    }
    return milliseconds;
  }
  function animateText(element) {
    const text = element.textContent;
    if (!text || element.childElementCount > 0) {
      return;
    }
    const speed = parseDuration(element.dataset.typingSpeed, DEFAULT_SPEED);
    const delay = parseDuration(element.dataset.typingDelay, DEFAULT_DELAY);
    const characters = segmenter
      ? Array.from(segmenter.segment(text), ({ segment }) => segment)
      : Array.from(text);
    const output = document.createTextNode('');
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    cursor.textContent = '|';
    cursor.setAttribute('aria-hidden', 'true');
    element.replaceChildren(output, cursor);
    if (typeof cursor.animate === 'function') {
      cursor.animate([
        { opacity: 1 },
        { opacity: 0 },
        { opacity: 1 }
      ], {
        duration: 1000,
        iterations: Infinity
      });
    }
    let index = 0;
    function typeNextCharacter() {
      if (!output.isConnected || output.parentNode !== element) {
        return;
      }
      if (speed === 0) {
        output.data = text;
        return;
      }
      output.appendData(characters[index]);
      index++;
      if (index < characters.length) {
        setTimeout(typeNextCharacter, speed);
      }
    }
    setTimeout(typeNextCharacter, delay);
  }
  function initialize() {
    document.querySelectorAll('#typing, [data-typing]').forEach(animateText);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
