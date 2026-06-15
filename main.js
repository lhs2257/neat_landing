/* =============================================
   NEAT Landing Page — main.js
============================================= */

/* ---------- 위스키 카드 데이터 + 랜덤 슬라이드 ---------- */
const WHISKY_DATA = [
  {
    img:  'imgs/라가불린_집.png',
    name: 'Lagavulin 16',
    meta: '16 YRS · ★★★★½',
    n: 'N  peat, smoky, sea breeze',
    p: 'P  dark chocolate, salt',
    f: 'F  long, warming, herbal',
  },
  {
    img:  'imgs/맥캘란_바.png',
    name: 'Macallan 18',
    meta: '18 YRS · ★★★★★',
    n: 'N  raisin, fig, sherry',
    p: 'P  dark chocolate, oak',
    f: 'F  extremely long, spice',
  },
  {
    img:  'imgs/글렌피딕_발코니.png',
    name: 'Glenfiddich 21',
    meta: '21 YRS · ★★★★',
    n: 'N  honey, apple, citrus',
    p: 'P  vanilla, oak, coconut',
    f: 'F  smooth, medium, sweet',
  },
  {
    img:  'imgs/발베니_집.png',
    name: 'Balvenie 14',
    meta: '14 YRS · ★★★★',
    n: 'N  honey, vanilla, oak',
    p: 'P  malt, toffee, sherry',
    f: 'F  warm, lingering, nutty',
  },
  {
    img:  'imgs/메이커스마크_집.png',
    name: "Maker's Mark",
    meta: 'Bourbon · ★★★½',
    n: 'N  caramel, vanilla, wood',
    p: 'P  sweet corn, oak, spice',
    f: 'F  smooth, soft, medium',
  },
  {
    img:  'imgs/히비키_바.png',
    name: 'Hibiki Harmony',
    meta: 'Blended · ★★★★½',
    n: 'N  rose, lychee, honey',
    p: 'P  orange peel, white chocolate',
    f: 'F  long, floral, elegant',
  },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function applyCard(data, imgEl, nameEl, metaEl, notesOrLines) {
  if (!imgEl) return;

  // 페이드 아웃
  imgEl.style.opacity = '0';

  setTimeout(() => {
    imgEl.src = data.img;
    imgEl.onload = () => { imgEl.style.opacity = '1'; };
    imgEl.onerror = () => { imgEl.style.opacity = '1'; };

    if (nameEl) nameEl.textContent = data.name;
    if (metaEl) metaEl.textContent = data.meta;

    // hero 카드: notes DOM
    if (notesOrLines && notesOrLines.isHero) {
      notesOrLines.el.innerHTML = `
        <div class="card-preview__note-row">
          <span class="card-preview__label">N</span>
          <span class="card-preview__value">${data.n.replace(/^N\s+/, '')}</span>
        </div>
        <div class="card-preview__note-row">
          <span class="card-preview__label">P</span>
          <span class="card-preview__value">${data.p.replace(/^P\s+/, '')}</span>
        </div>
        <div class="card-preview__note-row">
          <span class="card-preview__label">F</span>
          <span class="card-preview__value">${data.f.replace(/^F\s+/, '')}</span>
        </div>`;
    }

    // share 카드: 3개 텍스트 요소
    if (notesOrLines && notesOrLines.isShare) {
      notesOrLines.n.textContent = data.n;
      notesOrLines.p.textContent = data.p;
      notesOrLines.f.textContent = data.f;
    }
  }, 300);
}

function startCardSlider() {
  const heroImg   = document.querySelector('#hero-card .card-preview__img');
  const heroName  = document.getElementById('hero-card-name');
  const heroMeta  = document.getElementById('hero-card-meta');
  const heroNotes = document.getElementById('hero-card-notes');

  const shareImg  = document.querySelector('#share-card .feature-card__img');
  const shareName = document.getElementById('share-card-name');
  const shareMeta = document.getElementById('share-card-meta');
  const shareN    = document.getElementById('share-card-n');
  const shareP    = document.getElementById('share-card-p');
  const shareF    = document.getElementById('share-card-f');

  if (!heroImg && !shareImg) return;

  let deck = shuffle(WHISKY_DATA);
  let heroIdx = 0;
  let shareIdx = 1 % deck.length;

  const setHero  = () => applyCard(deck[heroIdx],  heroImg,  heroName,  heroMeta,  { isHero: true,  el: heroNotes });
  const setShare = () => applyCard(deck[shareIdx], shareImg, shareName, shareMeta, { isShare: true, n: shareN, p: shareP, f: shareF });

  // 최초 즉시 적용
  setHero();
  setShare();

  // 3초마다 순환 (두 카드 엇갈려 변경)
  setInterval(() => {
    heroIdx  = (heroIdx  + 1) % deck.length;
    // 덱 소진 시 다시 셔플
    if (heroIdx === 0) deck = shuffle(WHISKY_DATA);
    shareIdx = (heroIdx + 1) % deck.length;
    setHero();
    setShare();
  }, 3000);
}

startCardSlider();

/* ---------- 내비게이션 토글 (모바일) ---------- */
const navToggle = document.querySelector('.nav__toggle');
const navMenu   = document.querySelector('.nav__menu');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
    navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  });

  // 메뉴 링크 클릭 시 닫기
  navMenu.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', '메뉴 열기');
    });
  });
}

/* ---------- 헤더 스크롤 스타일 ---------- */
const header = document.querySelector('.site-header');
const onScroll = () => {
  if (window.scrollY > 20) {
    header.style.background = 'rgba(26,20,16,0.97)';
  } else {
    header.style.background = 'rgba(26,20,16,0.82)';
  }
};
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- 스크롤 애니메이션 (Reveal) ---------- */
const revealTargets = [
  '.section-header',
  '.problem__card',
  '.feature-item',
  '.step',
  '.quote-card',
  '.cta__heading',
  '.cta__desc',
  '.cta__buttons',
];

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${i * 80}ms`;
    revealObserver.observe(el);
  });
});

/* ---------- CTA 버튼 -> 모달 ---------- */
const modal      = document.getElementById('download-modal');
const modalClose = document.querySelector('.modal__close');
const modalBackdrop = document.querySelector('.modal__backdrop');
const ctaButtons = document.querySelectorAll('.btn--primary:not(.modal__submit)');

const openModal = () => {
  modal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal__input')?.focus();
};

const closeModal = () => {
  modal.setAttribute('hidden', '');
  document.body.style.overflow = '';
};

ctaButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    // App Store / Play Store 링크가 #인 경우만 모달로
    if (btn.getAttribute('href') === '#' || btn.getAttribute('href') === '#cta') {
      e.preventDefault();
      openModal();
    }
  });
});

modalClose?.addEventListener('click', closeModal);
modalBackdrop?.addEventListener('click', closeModal);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hasAttribute('hidden')) closeModal();
});

/* ---------- 모달 폼 제출 ---------- */
const modalForm    = document.querySelector('.modal__form');
const modalSuccess = document.querySelector('.modal__success');

modalForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('modal-email')?.value;
  if (!email) return;

  // 실제 배포 시 API 연결 가능 — 현재는 UI 피드백만
  modalForm.style.display = 'none';
  modalSuccess.removeAttribute('hidden');

  setTimeout(closeModal, 2400);
});

// 모달 닫힐 때 폼 초기화
const resetModal = () => {
  if (modalForm) modalForm.style.display = '';
  if (modalSuccess) modalSuccess.setAttribute('hidden', '');
  const input = document.getElementById('modal-email');
  if (input) input.value = '';
};
modalClose?.addEventListener('click', resetModal);
modalBackdrop?.addEventListener('click', resetModal);

/* ---------- 활성 내비 링크 하이라이트 ---------- */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav__link[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'nav__link--active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach(sec => sectionObserver.observe(sec));
