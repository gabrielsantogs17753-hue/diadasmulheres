const VALID_PASSWORDS = ['16042009', 'meuamor', 'carmen', 'gatinha'];
    const HINTS = [
      'Hmm... tente algo que represente a nossa história ❤️',
      '💡 Dica: pode ser uma data especial...',
      '💡 Dica: como você me chama às vezes?',
      '💡 Dica: talvez o nome dela ou um apelido carinhoso...',
      '💡 Dica: as senhas são: uma data (16042009), meuamor, carmen ou gatinha 🤫',
    ];

    let errorCount = 0;
    let openedCards = 0;
    let counterInterval = null;

    // PARTÍCULAS
    function createParticles() {
      const container = document.getElementById('particles-container');
      const emojis = ['✨', '⭐', '💫', '🌟'];
      for (let i = 0; i < 18; i++) {
        const el = document.createElement('div');
        el.className = 'particle';
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.left = Math.random() * 100 + '%';
        el.style.fontSize = (12 + Math.random() * 16) + 'px';
        el.style.animationDuration = (8 + Math.random() * 12) + 's';
        el.style.animationDelay = (Math.random() * 10) + 's';
        container.appendChild(el);
      }
    }

    // SENHA
    function checkPassword() {
      const input = document.getElementById('password-input');
      const hint  = document.getElementById('password-hint');
      const errMsg = document.getElementById('error-count-msg');
      const val = input.value.trim().toLowerCase();

      if (VALID_PASSWORDS.includes(val)) {
        input.style.borderColor = '#4caf50';
        input.style.boxShadow = '0 0 20px rgba(76,175,80,0.5)';
        hint.textContent = '✅ Acesso liberado! Entrando...';
        hint.style.color = '#a5d6a7';
        setTimeout(() => {
          goToScreen('screen-welcome');
          createFloatingHearts('hearts-bg-welcome', 20);
        }, 800);
      } else {
        errorCount++;
        input.classList.add('input-error');
        setTimeout(() => input.classList.remove('input-error'), 600);
        hint.textContent = HINTS[Math.min(errorCount - 1, HINTS.length - 1)];
        hint.style.color = '';
        if (errorCount >= 2) errMsg.textContent = `Tentativa ${errorCount} — continue tentando 💜`;
        input.value = '';
        input.focus();
      }
    }

    document.addEventListener('DOMContentLoaded', () => {
      document.getElementById('password-input').addEventListener('keydown', e => {
        if (e.key === 'Enter') checkPassword();
      });
      createParticles();
    });

    // NAVEGAÇÃO
    function goToScreen(id) {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById(id).classList.add('active');
      window.scrollTo(0, 0);
      if (id === 'screen-final') startFinalScreen();
      if (id === 'screen-timeline') startCounter();
    }

    // CORAÇÕES FLUTUANTES
    function createFloatingHearts(containerId, count) {
      const container = document.getElementById(containerId);
      if (!container) return;
      container.innerHTML = '';
      const emojis = ['❤️', '🧡', '💛', '💙', '💜', '🩷', '🌹', '✨'];
      for (let i = 0; i < count; i++) {
        const h = document.createElement('div');
        h.className = 'heart-float';
        h.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        h.style.left = Math.random() * 100 + '%';
        h.style.fontSize = (14 + Math.random() * 20) + 'px';
        h.style.animationDuration = (5 + Math.random() * 8) + 's';
        h.style.animationDelay = (Math.random() * 6) + 's';
        container.appendChild(h);
      }
    }

    // CARDS
    function openCard(el) {
      el.classList.add('opened');
      document.getElementById('modal-emoji').textContent = el.querySelector('.card-front').textContent.trim().split('\n')[0];
      document.getElementById('modal-msg').textContent = el.getAttribute('data-msg');
      document.getElementById('card-modal').classList.add('open');
      openedCards++;
      if (openedCards >= 6) {
        const btn = document.getElementById('love-next-btn');
        btn.style.display = 'inline-block';
      }
    }

    function closeCardModal() {
      document.getElementById('card-modal').classList.remove('open');
    }

    // CONTADOR EM TEMPO REAL
    const RELATIONSHIP_START = new Date('2025-11-18T00:00:00');
    let prevS = -1, prevM = -1, prevH = -1, prevD = -1;

    function pad(n) { return String(n).padStart(2, '0'); }

    function bumpEl(el) {
      el.classList.remove('bump');
      void el.offsetWidth;
      el.classList.add('bump');
    }

    function updateCounter() {
      const diff = Math.floor((new Date() - RELATIONSHIP_START) / 1000);
      const days = Math.floor(diff / 86400);
      const hours = Math.floor((diff % 86400) / 3600);
      const minutes = Math.floor((diff % 3600) / 60);
      const secs = diff % 60;

      const elD   = document.getElementById('count-days');
      const elH   = document.getElementById('count-hours');
      const elM   = document.getElementById('count-minutes');
      const elSec = document.getElementById('count-seconds');

      if (elSec && secs !== prevS)    { elSec.textContent = pad(secs);    bumpEl(elSec); prevS = secs; }
      if (elM   && minutes !== prevM) { elM.textContent   = pad(minutes); bumpEl(elM);   prevM = minutes; }
      if (elH   && hours !== prevH)   { elH.textContent   = pad(hours);   bumpEl(elH);   prevH = hours; }
      if (elD   && days !== prevD)    { elD.textContent   = days;         bumpEl(elD);   prevD = days; }

      const fc = document.getElementById('final-count');
      if (fc) fc.textContent = `${days} dias, ${pad(hours)}h ${pad(minutes)}m ${pad(secs)}s ❤️`;
    }

    function startCounter() {
      updateCounter();
      if (!counterInterval) counterInterval = setInterval(updateCounter, 1000);
    }

    // PROMESSA
    function revealPromise() {
      const reveal = document.getElementById('promise-reveal');
      const text   = document.getElementById('promise-text');
      reveal.style.opacity = '0';
      setTimeout(() => { reveal.style.display = 'none'; text.style.display = 'block'; }, 400);
    }

    // TELA FINAL
    function startFinalScreen() {
      startCounter();
      const container = document.getElementById('hearts-rain');
      container.innerHTML = '';
      const hearts = ['❤️', '🩷', '💖', '💗', '💓', '💞', '🌹', '✨', '💜', '🌸'];
      for (let i = 0; i < 30; i++) {
        const h = document.createElement('div');
        h.className = 'rain-heart';
        h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        h.style.left = Math.random() * 100 + '%';
        h.style.fontSize = (12 + Math.random() * 22) + 'px';
        h.style.animationDuration = (4 + Math.random() * 8) + 's';
        h.style.animationDelay = (Math.random() * 6) + 's';
        container.appendChild(h);
      }
    }

    function clickLove() {
      document.getElementById('love-click-btn').style.display = 'none';
      document.getElementById('love-response').style.display = 'block';
      for (let i = 0; i < 20; i++) {
        setTimeout(() => {
          const h = document.createElement('div');
          h.textContent = '❤️';
          h.style.cssText = `position:fixed;font-size:${20+Math.random()*20}px;left:${30+Math.random()*40}%;top:${20+Math.random()*60}%;pointer-events:none;z-index:999;`;
          document.body.appendChild(h);
          h.style.animation = 'floatUp 2s ease forwards';
          setTimeout(() => h.remove(), 2000);
        }, i * 80);
      }
    }