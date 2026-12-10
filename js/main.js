/* ===== 1. Mobile menu ===== */
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
}

/* ===== 2. Home page slideshow (only runs if the page has one) ===== */
const slides = document.querySelectorAll('.slide');
if (slides.length) {
  const count = document.getElementById('count');
  const pauseBtn = document.getElementById('pause');
  let current = 0, timer = null;

  const show = n => {
    slides[current].classList.remove('on');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('on');
    count.textContent = (current + 1) + ' / ' + slides.length;
  };
  const play = () => { timer = setInterval(() => show(current + 1), 6000); pauseBtn.textContent = 'II'; };
  const stop = () => { clearInterval(timer); timer = null; pauseBtn.textContent = '\u25B6'; };

  document.querySelectorAll('[data-dir]').forEach(b =>
    b.addEventListener('click', () => show(current + Number(b.dataset.dir))));
  pauseBtn.addEventListener('click', () => (timer ? stop() : play()));
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) stop(); else play();
}

/* ===== 3. YouTube videos =====
   Each .vframe has data-yt="VIDEO_ID". Empty = shows a "coming soon" box.
   The video loads only when the visitor clicks play (faster page). */
document.querySelectorAll('.vframe').forEach(box => {
  const id = box.dataset.yt.trim();
  if (!id) {
    box.classList.add('empty');
    box.textContent = 'Video coming soon';
    return;
  }
  box.style.backgroundImage = 'url(https://img.youtube.com/vi/' + id + '/hqdefault.jpg)';
  const btn = document.createElement('button');
  btn.className = 'play';
  btn.setAttribute('aria-label', 'Play ' + (box.dataset.title || 'video'));
  btn.textContent = '\u25B6';
  btn.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
    f.title = box.dataset.title || 'Video';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    box.innerHTML = '';
    box.appendChild(f);
  });
  box.appendChild(btn);
});

/* ===== 4. Contact form (Formspree) ===== */
const form = document.getElementById('contactForm');
if (form) {
  const status = document.getElementById('formStatus');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    status.className = '';
    if (form.action.includes('YOUR_FORM_ID')) {
      status.className = 'err';
      status.textContent = 'The form is not connected yet. Add your Formspree form ID in contact.html.';
      return;
    }
    status.textContent = 'Sending...';
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      });
      if (res.ok) {
        form.reset();
        status.className = 'ok';
        status.textContent = 'Thank you! Your message was sent.';
      } else {
        throw new Error('bad response');
      }
    } catch (err) {
      status.className = 'err';
      status.textContent = 'Sorry, the message could not be sent. Please email us instead.';
    }
  });
}

/* ===== 5. Language button (Google Translate) ===== */
window.googleTranslateElementInit = function () {
  new google.translate.TranslateElement({
    pageLanguage: 'en',
    includedLanguages: 'en,ko,ja,zh-CN,zh-TW',
    layout: google.translate.TranslateElement.InlineLayout.SIMPLE
  }, 'google_translate_element');
};
const gt = document.createElement('script');
gt.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
gt.async = true;
document.body.appendChild(gt);
