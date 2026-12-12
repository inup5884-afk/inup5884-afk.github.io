(() => {
  'use strict';
  const toggle = document.getElementById('sound');
  const Audio = window.AudioContext || window.webkitAudioContext;
  toggle.hidden = !Audio;
  let context, output, music, timer;
  let enabled = true;
  let phase = 'title';
  let step = 0;
  let nextBeat = 0;

  function unlock() {
    if (!enabled || !Audio || document.hidden) return;
    try {
      if (!context) {
        context = new Audio();
        output = context.createGain();
        output.gain.value = 0.58;
        output.connect(context.destination);
      }
      if (context.state !== 'running') context.resume().catch(() => {});
    } catch {
      toggle.hidden = true;
      context = null;
    }
  }

  function tone(bus, at, frequency, duration, volume, wave = 'sine', end = frequency, attack = 0.012) {
    const note = context.createOscillator();
    const envelope = context.createGain();
    note.type = wave;
    note.frequency.setValueAtTime(frequency, at);
    note.frequency.exponentialRampToValueAtTime(end, at + duration);
    envelope.gain.setValueAtTime(0, at);
    envelope.gain.linearRampToValueAtTime(volume, at + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    note.connect(envelope);
    envelope.connect(bus);
    note.start(at);
    note.stop(at + duration + 0.02);
  }

  function schedule() {
    const now = context.currentTime;
    if (nextBeat < now) nextBeat = now;
    while (nextBeat < now + 0.15) {
      const tense = phase === 'selected';
      const track=document.querySelector('.duel').dataset.music;
      const line=track==='moon'?[110,146.83,130.81,164.81]:track==='rush'?[55,55,61.74,49]:[73.42,65.41,77.78,55];
      const bass=line[Math.floor(step/8)%4];
      if(track==='moon')tone(music,nextBeat,bass*[2,3,4,6,4,3,5,3][step%8],1.3,.095);
      if(track==='rush')tone(music,nextBeat,bass*(step%2?3:2),.17,.1,'triangle');
      if (step % 8 === 0) {
        for (const ratio of [1, 2.006, 3, 4.756]) {
          tone(music, nextBeat, bass * ratio, 4.8, 0.075, 'sine', bass * ratio * 0.996, 0.52);
        }
      }
      if (step % 2 === 0 || tense) {
        tone(music, nextBeat, 115, 0.33, 0.17, 'sine', 46);
        tone(music, nextBeat, bass * 2, 0.46, 0.065, 'triangle');
      }
      if (step % 4 === 3) {
        tone(music, nextBeat, 440, 0.8, 0.028, 'sine', 436);
        tone(music, nextBeat, 932.3, 0.54, 0.015);
      }
      nextBeat += (tense ? 0.32 : 0.44)*(track==='rush'?.7:track==='moon'?1.16:1);
      step++;
    }
  }

  function stopMusic() {
    clearInterval(timer);
    if (!music) return;
    const old = music;
    old.gain.setTargetAtTime(0, context.currentTime, 0.04);
    setTimeout(() => old.disconnect(), 250);
    music = null;
  }

  function startMusic() {
    if (!enabled || !context || document.hidden || music) return;
    if (phase !== 'question' && phase !== 'selected') return;
    music = context.createGain();
    music.connect(output);
    nextBeat = context.currentTime + 0.04;
    schedule();
    timer = setInterval(schedule, 75);
  }

  function play(event) {
    if(event==='buzz'||event==='rival-buzz'){
      if(enabled&&context&&!document.hidden){
        const now=context.currentTime;
        const notes=event==='buzz'?[659,988]:[370,277];
        notes.forEach((pitch,i)=>tone(output,now+.075*i,pitch,.24,.17,'triangle',pitch*1.02));
      }
      return;
    }
    phase = event;
    if (!enabled || !context || document.hidden) return;
    const now = context.currentTime;
    if (event === 'question' || event === 'selected') {
      startMusic();
      if (event === 'selected') {
        tone(output, now, 660, 0.2, 0.13, 'triangle', 600);
        tone(output, now, 1326, 0.25, 0.045);
      }
      return;
    }
    stopMusic();
    if (event === 'title') return;
    const success = event === 'correct' || event === 'result';
    tone(output, now, 155, 0.45, 0.28, 'sine', 42);
    const phrase = event === 'result' ? [220, 330, 440, 554.37, 659.25, 880]
      : success ? [293.66, 440, 587.33, 739.99] : [196, 146.83, 110];
    phrase.forEach((pitch, index) => {
      const time = now + 0.115 + index * (success ? 0.085 : 0.15);
      tone(output, time, pitch, 1.05, 0.14, 'triangle', success ? pitch : pitch * 0.91);
      tone(output, time, pitch * 2.003, 0.84, 0.055);
    });
  }

  function sync() {
    if (!enabled || document.hidden) {
      stopMusic();
      if (context) output.gain.setTargetAtTime(0, context.currentTime, 0.01);
    } else {
      unlock();
      if (context) output.gain.setTargetAtTime(0.58, context.currentTime, 0.01);
      startMusic();
    }
  }
  toggle.addEventListener('click', () => {
    enabled = !enabled;
    if(!enabled)window.speechSynthesis?.cancel();
    toggle.textContent = enabled ? '音あり' : '消音中';
    toggle.setAttribute('aria-pressed', String(enabled));
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  window.duelAudio = {unlock, play};
})();
