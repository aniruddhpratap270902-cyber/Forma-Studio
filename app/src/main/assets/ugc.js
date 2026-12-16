(() => {
  const dialog = document.querySelector('#ugc');
  const field = name => dialog.querySelector('#ugc-' + name);
  const scenes = [
    ['Hook', 'Ever get ready to leave, then start feeling warm before you even reach the door?',
      'Eye-level selfie. Start with the fan beside her shoulder. Raise it beside her cheek and hold.', 1],
    ['Feature', 'See this little round button? It’s right here on the handle, just above my fingers.',
      'Tight portrait, fan beside her cheek. Point to the visible button with her free hand, then lower that hand.', 1.13],
    ['Call to action', 'Want a closer look? Check the product details and see if this fan is right for you.',
      'Eye-level selfie. Start beside her cheek, lower the fan to shoulder height and finish with a relaxed smile.', 1],
    ['Optional B-roll', '', 'Close-up of the fan held steadily in her hand. Slowly move closer to the grille and handle. Keep her face out of frame.', 2.45]
  ];
  const prompt = dialog.querySelector('textarea');
  let timer, index = 0;
  function stop() {
    clearInterval(timer);
    timer = null;
    field('play').textContent = 'Play 24s';
  }
  function show(i) {
    index = i;
    const [name, line, action, scale] = scenes[i];
    field('title').textContent = name + ' · 8s';
    field('line').textContent = line ? '“' + line + '”' : 'Silent insert';
    field('action').textContent = action;
    dialog.querySelector('img').style.transform = 'scale(' + scale + ')';
    field('time').textContent = i === 3 ? 'Outside main cut' : i*8 + ' / 24 s';
    [...field('scenes').children].forEach((b,j) => b.setAttribute('aria-pressed', i === j));
    field('copy').textContent = 'Copy Veo 3.1 prompt';
    prompt.value = 'Eight seconds, vertical 9:16, one realistic smartphone take. Match the attached reference exactly. Same adult woman, side-parted dark hair, gold hoops, beige linen shirt, bright living room and soft window light. Preserve the ivory fan’s proportions, radial grille, single round button and grip. ' + action +
      (line ? ' Look into the lens and say exactly “' + line + '” in a warm conversational voice. Natural lip sync and subtle gestures. Hold the final pose for one beat.' : ' Silent audio, no speech.') +
      ' No cuts, captions, added logos, graphics or music.';
  }
  scenes.forEach(([name], i) => {
    const button = document.createElement('button');
    button.textContent = name;
    button.onclick = () => { stop(); show(i); };
    field('scenes').append(button);
  });
  document.querySelector('#ugc-open').onclick = () => { show(0); dialog.showModal(); dialog.scrollTop = 0; };
  dialog.onclose = stop;
  field('play').onclick = () => {
    if (timer) return stop();
    show(0);
    const start = performance.now();
    field('play').textContent = 'Stop';
    timer = setInterval(() => {
      const seconds = Math.min(24, Math.floor((performance.now()-start)/1000));
      const next = Math.min(2, Math.floor(seconds/8));
      if (next !== index) show(next);
      field('time').textContent = seconds + ' / 24 s';
      if (seconds === 24) stop();
    }, 100);
  };
  field('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(prompt.value);
      field('copy').textContent = 'Copied';
    } catch {
      prompt.parentElement.open = true;
      prompt.focus();
      prompt.select();
      field('copy').textContent = document.execCommand('copy') ? 'Copied' : 'Select and copy below';
    }
  };
})();
