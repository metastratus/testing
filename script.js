(function () {
  const button = document.getElementById('magicButton');
  if (!button) return;

  const clickTimestamps = [];
  let purpleTimeoutId = null;

  function isPurpleActive() {
    return purpleTimeoutId !== null;
  }

  function pruneOld(nowMs) {
    const cutoff = nowMs - 5000; // 5 seconds window
    while (clickTimestamps.length && clickTimestamps[0] < cutoff) {
      clickTimestamps.shift();
    }
  }

  function triggerPurple() {
    if (purpleTimeoutId !== null) {
      clearTimeout(purpleTimeoutId);
    }
    button.classList.add('purple');

    purpleTimeoutId = setTimeout(() => {
      button.classList.remove('purple');
      purpleTimeoutId = null;
    }, 5000); // purple for 5 seconds
  }

  button.addEventListener('click', () => {
    const now = Date.now();

    // Always turn red on any click
    button.classList.add('red');

    // If purple is active, keep it until its timer ends
    if (isPurpleActive()) {
      return;
    }

    // Count clicks within last 5 seconds
    pruneOld(now);
    clickTimestamps.push(now);

    if (clickTimestamps.length >= 5) {
      triggerPurple();
      // Reset sequence so user needs another 5-in-5s after this
      clickTimestamps.length = 0;
    }
  });
})();
