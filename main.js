/* 极简交互：顶栏显隐 / 真名解放 / 滚动淡入 / 平滑滚动 */
(() => {
  'use strict';

  /* 1. 顶栏：滚过首屏后加底色 */
  const topbar = document.getElementById('topbar');
  if (topbar) {
    const sync = () => topbar.classList.toggle('is-scrolled', window.scrollY > window.innerHeight * 0.55);
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
  }

  /* 2. 真名解放（桌面 hover 由 CSS 负责，点击/触摸走这里；同时换立绘） */
  const truename = document.getElementById('truename');
  const portraitAlt = document.querySelector('.portrait__img--alt');
  if (truename) {
    truename.addEventListener('click', () => {
      const on = truename.getAttribute('aria-pressed') === 'true';
      truename.setAttribute('aria-pressed', on ? 'false' : 'true');
      document.body.classList.toggle('is-revealed', !on);
      if (portraitAlt) portraitAlt.style.opacity = on ? '' : '1';
    });
  }

  /* 3. 进入视口淡入 */
  const items = document.querySelectorAll('.reveal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add('is-in'));
  }

  /* 4. 锚点平滑滚动（保留地址栏锚点） */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', id);
    });
  });

  /* 5. 年份 */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
