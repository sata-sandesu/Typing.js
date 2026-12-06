(() => {
  'use strict';

  const DEFAULT_SPEED = 150;
  const DEFAULT_DELAY = 1000;
  const MAX_TIMER_DELAY = 2147483647;

  const segmenter = typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null;

  // Browser timers use a signed 32-bit delay in milliseconds.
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

    // Do not replace nested markup or initialize an element twice.
    if (!text || element.childElementCount > 0) {
      return;
    }

    const speed = parseDuration(element.dataset.typingSpeed, DEFAULT_SPEED);
    const delay = parseDuration(element.dataset.typingDelay, DEFAULT_DELAY);

    // Keep grapheme clusters intact when the browser supports segmentation.
    const characters = segmenter
      ? Array.from(segmenter.segment(text), ({ segment }) => segment)
      : Array.from(text);

    // A separate text node lets the cursor remain in place as the text grows.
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

  // A deferred or dynamically loaded script may run after parsing.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
