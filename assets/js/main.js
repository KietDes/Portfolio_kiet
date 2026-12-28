(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const it = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const VI = {
    copied: 'Đã chép số 0971 367 503.',
    copyFail: 'Không chép được. Bạn giữ vào số ở trên để chép.',
    needText: 'Bạn viết vài chữ góp ý trước đã nhé.',
    fbCopied: 'Đã chép góp ý. Bạn dán vào khung chat Zalo vừa mở rồi bấm gửi.',
    fbCopyFail: 'Zalo đã mở. Bạn chép phần góp ý ở trên rồi dán vào khung chat.',
    fbMail: 'Đang mở ứng dụng email. Nếu không thấy, bạn gửi qua Zalo giúp mình.',
    fbSubject: 'Góp ý trang portfolio',
    menuOpen: 'Mở menu', menuClose: 'Đóng menu',
    title: document.title
  };
  let en = false;
  const t = k => (en ? window.EN[k] : VI[k]);

  /* Ngôn ngữ: tiếng Việt nằm sẵn trong HTML, tiếng Anh ở en.js */
  const slots = [
    ...$$('[data-i]').map(el => ({ el, k: el.dataset.i, vi: el.textContent, set: v => { el.textContent = v; } })),
    ...$$('[data-i-alt]').map(el => ({ el, k: el.dataset.iAlt, vi: el.alt, set: v => { el.alt = v; } })),
    ...$$('[data-i-label]').map(el => ({ el, k: el.dataset.iLabel, vi: el.getAttribute('aria-label'), set: v => el.setAttribute('aria-label', v) })),
    ...$$('[data-i-ph]').map(el => ({ el, k: el.dataset.iPh, vi: el.placeholder, set: v => { el.placeholder = v; } }))
  ];
  const nums = $$('.kenh strong').map(el => ({ el, vi: el.textContent }));
  const langBtn = $('.lang');
  function setLang(toEn, save) {
    en = toEn && !!window.EN;
    root.lang = en ? 'en' : 'vi';
    slots.forEach(s => s.set(en ? window.EN[s.k] ?? s.vi : s.vi));
    nums.forEach(n => { n.el.textContent = en ? n.vi.replace(',', '.') : n.vi; });
    document.title = t('title');
    langBtn.innerHTML = en ? '<b>EN</b><i>VI</i>' : '<b>VI</b><i>EN</i>';
    langBtn.setAttribute('aria-label', en ? 'Chuyển sang tiếng Việt' : 'Switch to English');
    burger.setAttribute('aria-label', t(burger.getAttribute('aria-expanded') === 'true' ? 'menuClose' : 'menuOpen'));
    $$('.bao').forEach(b => { b.textContent = ''; });
    hdChip(); hdVe();
    if (save) try { localStorage.setItem('lang', en ? 'en' : 'vi'); } catch {}
  }

  /* Menu điện thoại */
  const burger = $('.burger'), nav = $('.nav');
  function menu(open) {
    nav.classList.toggle('hien', open);
    document.body.classList.toggle('khoa', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', t(open ? 'menuClose' : 'menuOpen'));
    $('.bong').hidden = open;
    if (open) closeBoxes();
  }
  burger.addEventListener('click', () => menu(!nav.classList.contains('hien')));
  nav.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
  matchMedia('(min-width: 900px)').addEventListener('change', () => menu(false));

  /* Bong bóng gọn lại khi cuộn, nút Góp ý ẩn khi cuộn xuống */
  const bong = $('.bong');
  let wait = false, lastY = 0;
  function draw() {
    wait = false;
    const y = scrollY, end = y + innerHeight > root.scrollHeight - 260;
    bong.classList.toggle('gon', y > innerHeight * .5);
    if (Math.abs(y - lastY) > 6 || end) {
      bong.classList.toggle('an', y > lastY && y > innerHeight * .5 && !end);
      lastY = y;
    }
  }
  addEventListener('scroll', () => { if (!wait) { wait = true; requestAnimationFrame(draw); } }, { passive: true });
  draw();

  /* So ảnh trước, sau */
  const cmp = $('.so-sanh'), bar = $('input', cmp);
  const slide = () => cmp.style.setProperty('--x', bar.value + '%');
  bar.addEventListener('input', slide);
  slide();

  /* Dải logo: tự lướt sang nhóm kế tiếp sau mỗi 5 giây, dừng khi người xem đang chạm vào */
  const dai = $('.dt-dai'), dem = $('.dt-dem');
  const buoc = () => dai.clientWidth + (parseFloat(getComputedStyle(dai).columnGap) || 0);
  const cuoi = () => dai.scrollWidth - dai.clientWidth;
  const soTrang = () => Math.max(1, Math.ceil(cuoi() / buoc() - .02) + 1);
  const trang = () => (dai.scrollLeft >= cuoi() - 2 ? soTrang() - 1 : Math.round(dai.scrollLeft / buoc()));
  const veDem = () => { dem.textContent = (trang() + 1) + ' / ' + soTrang(); };
  const toiTrang = n => { const k = soTrang(); dai.scrollTo({ left: Math.min(((n + k) % k) * buoc(), cuoi()), behavior: it ? 'auto' : 'smooth' }); };
  let nghiToi = 0, dangThay = false, dangRe = false;
  const nghi = () => { nghiToi = Date.now() + 9000; };
  $('.dt-toi').addEventListener('click', () => { toiTrang(trang() + 1); nghi(); });
  $('.dt-lui').addEventListener('click', () => { toiTrang(trang() - 1); nghi(); });
  ['pointerdown', 'touchstart', 'wheel', 'keydown', 'focusin'].forEach(e => dai.addEventListener(e, nghi, { passive: true }));
  const khung = dai.parentNode;
  khung.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') dangRe = true; });
  khung.addEventListener('pointerleave', () => { dangRe = false; });
  dai.addEventListener('scroll', () => requestAnimationFrame(veDem), { passive: true });
  addEventListener('resize', veDem);
  veDem();
  if (!it && 'IntersectionObserver' in window) {
    new IntersectionObserver(es => { dangThay = es[0].isIntersecting; }, { threshold: .6 }).observe(dai);
    setInterval(() => { if (dangThay && !dangRe && !document.hidden && Date.now() > nghiToi) toiTrang(trang() + 1); }, 5000);
  }

  /* Hỏi nhanh: tra trong dữ liệu có sẵn ở hoi-dap.js, không gửi câu hỏi đi đâu */
  const KB = window.HOI_DAP, hdQ = $('#hd-q'), hdBox = $('.hd-tl'), hdGoi = $('.hd-goi');
  const lg = () => (en ? 'en' : 'vi');
  const chuan = q => ' ' + q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  const bo = (n, ds) => (ds || []).reduce((m, x) => m.split(' ' + x + ' ').join('  '), n);
  const co = (n, k) => n.includes(' ' + k + ' ');
  function tra(q) {
    const n = chuan(q);
    if (n.trim().length < 2) return null;
    const r = bo(n, KB.rieng.bo);
    if (KB.rieng.k.some(k => co(r, k))) return { rieng: true };
    let best = null, top = 0;
    KB.muc.forEach(m => {
      const s = bo(n, m.x);
      const d = m.k.reduce((t, k) => t + (co(s, k) ? k.split(' ').length : 0), 0) * (m.w || 1);
      if (d > top) { top = d; best = m; }
    });
    return best ? { m: best } : { khong: true };
  }
  let hdNow = null;
  function hdVe() {
    if (!hdNow || !KB) return;
    const L = lg(), r = hdNow.r;
    $('.hd-hoi').textContent = KB.nhan[L] + ' ' + (hdNow.goi ? r.m.q[L] : hdNow.q);
    $('.hd-dap').textContent = r.rieng ? KB.rieng[L] : r.khong ? KB.khong[L] : r.m.a[L];
    const xem = $('.hd-xem'), to = r.m && r.m.to;
    xem.hidden = !to;
    if (to) { xem.href = to; xem.textContent = KB.xem[L]; }
    const lh = !!(r.rieng || r.khong || (r.m && r.m.z));
    $('.hd-zalo').hidden = $('.hd-tel').hidden = !lh;
    $('.hd-lh').hidden = !lh || $('.hd-dap').textContent.includes('0971');
    hdBox.hidden = false;
  }
  function hdChip() {
    if (!KB) return;
    hdGoi.replaceChildren(...KB.goi.map(id => {
      const m = KB.muc.find(x => x.id === id), li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.textContent = m.q[lg()];
      b.addEventListener('click', () => { hdQ.value = m.q[lg()]; hdNow = { goi: true, r: { m } }; hdVe(); });
      li.append(b);
      return li;
    }));
  }
  $('.hd-o').addEventListener('submit', e => {
    e.preventDefault();
    const r = KB && tra(hdQ.value);
    if (!r) { hdQ.focus(); return; }
    hdNow = { q: hdQ.value.trim().slice(0, 140), r };
    hdVe();
  });
  hdChip();

  /* Các khối hiện dần khi cuộn tới (bỏ qua nếu máy đặt giảm chuyển động) */
  if (!it && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('ra'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    $$('.con-so>div,.viec>li,.buoc>li,.da,.cc>li,.sp>li,.dieu>div,.cau,.moc-nghe>li,.hd-o').forEach(el => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('cho'); io.observe(el); }
    });
  }

  /* Hộp chi tiết của sáu việc */
  $$('.mo-viec').forEach(b => b.addEventListener('click', () => {
    const d = document.getElementById(b.getAttribute('aria-controls'));
    if (!d || !d.showModal) return;
    d.showModal();
    $('h2', d).focus({ preventScroll: true });
    $('.hv-than', d).scrollTop = 0;
  }));
  $$('.hv').forEach(d => d.addEventListener('click', e => {
    if (e.target === d || e.target.closest('.dong,a[href^="#"]')) d.close();
  }));
  /* Vuốt ngoài phần cuộn của hộp thì trang phía sau đứng yên */
  $$('.hv').forEach(d => d.addEventListener('touchmove', e => {
    const t = $('.hv-than', d);
    if (e.touches.length === 1 && !(t.contains(e.target) && t.scrollHeight > t.clientHeight)) e.preventDefault();
  }, { passive: false }));

  /* Hai bong bóng chat */
  const boxes = [[$('.b-lienhe'), $('#hop-lienhe')], [$('.b-gopy'), $('#hop-gopy')]];
  function closeBoxes(focusBack) {
    boxes.forEach(([btn, box]) => {
      if (!box.hidden) { box.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focusBack) { bong.hidden = false; btn.focus(); } }
    });
    if (!nav.classList.contains('hien')) bong.hidden = false;
  }
  boxes.forEach(([btn, box]) => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      closeBoxes();
      box.hidden = false; bong.hidden = true;
      btn.setAttribute('aria-expanded', 'true');
      $('.bao', box).textContent = '';
      $('textarea, a', box).focus({ preventScroll: true });
    });
    $('.dong', box).addEventListener('click', () => closeBoxes(true));
    box.addEventListener('click', e => e.stopPropagation());
  });
  document.addEventListener('click', () => closeBoxes());
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (nav.classList.contains('hien')) { menu(false); burger.focus(); } else closeBoxes(true);
  });

  const say = (box, key, bad) => { const b = $('.bao', box); b.textContent = t(key); b.classList.toggle('loi', !!bad); };
  const copy = async s => { try { await navigator.clipboard.writeText(s); return true; } catch { return false; } };

  $('.chep').addEventListener('click', async () => {
    const ok = await copy('0971367503');
    say(boxes[0][1], ok ? 'copied' : 'copyFail', !ok);
  });

  const form = $('#hop-gopy'), nd = $('#gy-nd'), ten = $('#gy-ten');
  function message() {
    const s = nd.value.trim();
    if (!s) { say(form, 'needText', true); nd.focus(); return ''; }
    return `[${t('fbSubject')}] ${s}${ten.value.trim() ? '\n– ' + ten.value.trim() : ''}`;
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const m = message(); if (!m) return;
    const copying = copy(m);
    window.open('https://zalo.me/0971367503', '_blank', 'noopener,noreferrer');
    say(form, await copying ? 'fbCopied' : 'fbCopyFail');
  });
  $('.gui-mail').addEventListener('click', () => {
    const m = message(); if (!m) return;
    location.href = 'mailto:kiet.nt.media@gmail.com?subject=' + encodeURIComponent(t('fbSubject')) + '&body=' + encodeURIComponent(m);
    say(form, 'fbMail');
  });

  langBtn.addEventListener('click', () => setLang(!en, true));
  let start = new URLSearchParams(location.search).get('lang');
  if (!start) try { start = localStorage.getItem('lang'); } catch {}
  if (start === 'en') setLang(true);
})();
