/* Narración por fragmentos: evita colas superpuestas y permite seguir cada paso. */
window.RecipeVoice = (() => {
  const supported = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const synth = window.speechSynthesis;
  let queue = [], position = 0, generation = 0, current = null, state = 'idle';
  let root, status, pause, stopButton, rate, voices;
  let speed = '1', preferredVoice = '';
  try { speed = localStorage.getItem('recipe-speed') || '1'; preferredVoice = localStorage.getItem('recipe-voice') || ''; } catch {}
  const clearHighlight = () => root?.querySelectorAll('.is-speaking').forEach(el => el.classList.remove('is-speaking'));
  function controls() {
    if (!root) return;
    pause.disabled = state === 'idle'; stopButton.disabled = state === 'idle';
    pause.textContent = state === 'paused' ? 'Continuar' : 'Pausar';
  }
  function stop(message = 'Lectura detenida.') {
    generation++; queue = []; current = null; state = 'idle';
    if (supported) synth.cancel();
    clearHighlight(); if (status) status.textContent = message; controls();
  }
  function speak() {
    if (position >= queue.length) { stop('Lectura terminada.'); return; }
    const token = generation, part = queue[position];
    clearHighlight(); part.element?.classList.add('is-speaking');
    status.textContent = part.label;
    const utterance = new SpeechSynthesisUtterance(part.text);
    current = utterance; utterance.lang = 'es-DO'; utterance.rate = Number(rate.value);
    const available = synth.getVoices();
    utterance.voice = available.find(v => v.voiceURI === voices.value) || available.find(v => /^es[-_]DO/i.test(v.lang)) || available.find(v => /^es/i.test(v.lang)) || null;
    utterance.onend = () => { if (token !== generation) return; position++; speak(); };
    utterance.onerror = event => {
      if (token !== generation) return;
      stop(event.error === 'not-allowed' ? 'Activa la lectura pulsando Escuchar.' : 'No se pudo leer. Prueba otra voz o vuelve a pulsar Escuchar.');
    };
    state = 'speaking'; controls(); synth.speak(utterance);
  }
  function play(parts) {
    stop(''); if (!supported) return;
    queue = parts; position = 0; speak();
  }
  function populateVoices() {
    if (!voices || !supported) return;
    const spanish = synth.getVoices().filter(v => /^es/i.test(v.lang));
    voices.replaceChildren(new Option('Español automático', ''));
    spanish.forEach(v => voices.add(new Option(v.name + ' · ' + v.lang, v.voiceURI)));
    voices.value = spanish.some(v => v.voiceURI === preferredVoice) ? preferredVoice : '';
  }
  function mount(container) {
    stop(''); root = container;
    const panel = document.createElement('section'); panel.className = 'voice-panel'; panel.setAttribute('aria-label', 'Controles de lectura');
    panel.innerHTML = '<strong>Tu ayudante de cocina</strong><div class="voice-options"><label>Velocidad <select class="voice-rate"><option value="0.75">0.75× · Lenta</option><option value="1">1× · Normal</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label><label>Voz <select class="voice-select"></select></label></div><div class="voice-actions"><button type="button" class="voice-pause" disabled>Pausar</button><button type="button" class="voice-stop" disabled>Detener</button></div><p class="voice-status" role="status"></p>';
    container.querySelector('.voice-slot').append(panel);
    status = panel.querySelector('.voice-status'); pause = panel.querySelector('.voice-pause'); stopButton = panel.querySelector('.voice-stop'); rate = panel.querySelector('.voice-rate'); voices = panel.querySelector('.voice-select');
    rate.value = ['0.75','1','1.25','1.5'].includes(speed) ? speed : '1';
    status.textContent = supported ? 'Elige qué escuchar. La voz depende de tu navegador y dispositivo.' : 'Este navegador no ofrece lectura en voz alta. Puedes seguir todos los pasos en pantalla.';
    container.querySelectorAll('[data-speak]').forEach(button => { button.disabled = !supported; });
    populateVoices();
    rate.onchange = () => { speed = rate.value; try { localStorage.setItem('recipe-speed', speed); } catch {} restart(); };
    voices.onchange = () => { preferredVoice = voices.value; try { localStorage.setItem('recipe-voice', preferredVoice); } catch {} restart(); };
    pause.onclick = () => {
      if (state === 'paused') { synth.resume(); state = 'speaking'; status.textContent = queue[position]?.label || 'Leyendo…'; }
      else if (state === 'speaking') { synth.pause(); state = 'paused'; status.textContent = 'Lectura en pausa.'; }
      controls();
    };
    stopButton.onclick = () => stop();
  }
  function restart() {
    if (state === 'idle' || !current) return;
    generation++; synth.cancel(); speak();
  }
  if (supported) synth.addEventListener('voiceschanged', populateVoices);
  window.addEventListener('pagehide', () => stop(''));
  return { mount, play, stop };
})();
