// X starts every video muted. This turns the sound on for the one that is playing.
// Your last choice wins: mute a video with X's own speaker button and later videos
// stay muted too, until you unmute one or refresh the page.
(() => {
  let soundOn = true;
  let volume = null; // set once you move X's volume slider

  // The last player control you used, to tell your clicks apart from X's own changes.
  const touch = { control: null, mKey: false, held: false, time: -Infinity };
  const lastSeen = new WeakMap(); // video -> { muted, volume }

  // X's GIFs are silent looping videos, so they never need sound.
  const isGif = (v) => (v.currentSrc || v.src).includes('/tweet_video/');

  function changedByYou(video) {
    if (!touch.held && performance.now() - touch.time > 500) return false;
    if (touch.mKey) return true; // X's keyboard shortcut for mute
    if (!touch.control) return false;
    const c = touch.control.getBoundingClientRect();
    const v = video.getBoundingClientRect();
    const x = c.left + c.width / 2;
    const y = c.top + c.height / 2;
    return x >= v.left && x <= v.right && y >= v.top && y <= v.bottom;
  }

  // Compares against the last known state rather than trusting event order: a click
  // is handled before the browser gets round to sending its volumechange event.
  function noticeYourChoice(video) {
    const before = lastSeen.get(video);
    lastSeen.set(video, { muted: video.muted, volume: video.volume });
    if (!before || !changedByYou(video)) return;
    if (before.muted !== video.muted) {
      soundOn = !video.muted;
      // Also quieten videos you heard earlier, in case you scroll back to them.
      if (!soundOn) document.querySelectorAll('video').forEach((v) => (v.muted = true));
    }
    if (before.volume !== video.volume && !video.muted) volume = video.volume;
  }

  function playWithSound() {
    const playing = [...document.querySelectorAll('video')].filter((v) => !v.paused && !isGif(v));
    playing.forEach(noticeYourChoice);

    // Chrome pauses a video that gets sound before you have clicked anywhere on the page.
    if (!soundOn || !navigator.userActivation.hasBeenActive) return;
    // Something already has sound (the pop-out player, say): never play two at once.
    if (!playing.length || playing.some((v) => !v.muted)) return;

    const fromCentre = (v) => {
      const r = v.getBoundingClientRect();
      return Math.abs(r.top + r.height / 2 - innerHeight / 2);
    };
    const video = playing.sort((a, b) => fromCentre(a) - fromCentre(b))[0];
    if (volume !== null) video.volume = volume;
    video.muted = false;
    lastSeen.set(video, { muted: false, volume: video.volume });
  }

  function noteTouch(e) {
    if (!e.isTrusted) return;
    touch.control = e.target.closest?.('button, [role="button"], [role="slider"], input') ?? null;
    touch.mKey = e.type === 'keydown' && e.key?.toLowerCase() === 'm';
    touch.held = e.type === 'pointerdown';
    touch.time = performance.now();
  }

  function endTouch() {
    touch.held = false;
    touch.time = performance.now();
  }

  const on = (type, fn) => window.addEventListener(type, fn, true);

  on('pointerdown', noteTouch);
  on('keydown', noteTouch);
  on('pointerup', endTouch);
  on('pointercancel', endTouch);

  on('volumechange', (e) => {
    if (!isGif(e.target)) noticeYourChoice(e.target);
  });
  for (const type of ['play', 'playing', 'pause']) on(type, playWithSound);
  // After X has handled your click, so the two never undo each other.
  for (const type of ['click', 'keyup']) on(type, () => setTimeout(playWithSound));
})();
