/* =========================================================
   NOVA HUB — Soft click-sound engine (Web Audio API)
   No audio files needed: every sound is synthesized live,
   so it stays tiny and works instantly offline.
========================================================= */
const NovaSound = (() => {
  let ctx = null;
  let enabled = true;

  function getCtx(){
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // A short, soft sine "click" with a fast exponential decay.
  // type: 'soft' (nav), 'tick' (small icon), 'pop' (primary action)
  function play(type = 'soft'){
    if (!enabled) return;
    try{
      const c = getCtx();
      const now = c.currentTime;

      const presets = {
        soft: { freq: 520, freq2: 780, dur: 0.14, gain: 0.05 },
        tick: { freq: 720, freq2: 900, dur: 0.08, gain: 0.04 },
        pop:  { freq: 420, freq2: 640, dur: 0.18, gain: 0.065 },
      };
      const p = presets[type] || presets.soft;

      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      osc.frequency.exponentialRampToValueAtTime(p.freq2, now + p.dur * 0.6);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(p.gain, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.dur);

      osc.connect(gain).connect(c.destination);
      osc.start(now);
      osc.stop(now + p.dur + 0.02);
    }catch(e){ /* audio not available — fail silently */ }
  }

  function setEnabled(v){ enabled = v; }
  function isEnabled(){ return enabled; }

  // Attach to any element carrying data-sound="soft|tick|pop"
  function bindAll(root = document){
    root.querySelectorAll('[data-sound]').forEach(el => {
      if (el.__novaSoundBound) return;
      el.__novaSoundBound = true;
      el.addEventListener('click', () => play(el.dataset.sound));
    });
  }

  return { play, setEnabled, isEnabled, bindAll };
})();
