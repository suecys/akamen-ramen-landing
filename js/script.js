// ===== 헤더 스크롤 상태 =====
const siteHeader = document.getElementById('siteHeader');
const bowlWrap = document.getElementById('bowlWrap');
const bgOverlay = document.getElementById('bgOverlay');

let ticking = false;

function updateOnScroll() {
  const scrollY = window.scrollY;
  const heroHeight = window.innerHeight;

  siteHeader.classList.toggle('scrolled', scrollY > 60);

  const progress = Math.min(scrollY / (heroHeight * 0.9), 1);
  const scale = 1 - 0.35 * progress;
  const translateY = -progress * 50;
  const blur = progress * 6;
  const brightness = 1 - 0.35 * progress;

  bowlWrap.style.transform = `scale(${scale}) translateY(${translateY}px)`;
  bowlWrap.style.filter = `blur(${blur}px) brightness(${brightness})`;
  bgOverlay.style.opacity = 0.15 + progress * 0.75;

  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(updateOnScroll);
    ticking = true;
  }
}, { passive: true });

updateOnScroll();

// ===== 맨 위로 이동 버튼 =====
const toTopBtn = document.getElementById('toTop');

window.addEventListener('scroll', () => {
  toTopBtn.classList.toggle('show', window.scrollY > window.innerHeight * 0.6);
}, { passive: true });

toTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 모바일 내비게이션 =====
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

navToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => mainNav.classList.remove('open'));
});

// ===== 스크롤 reveal 애니메이션 =====
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealEls.forEach((el) => revealObserver.observe(el));

// ===== 매출 숫자 카운트업 =====
const statNums = document.querySelectorAll('.stat-num');

function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1200;
  const start = performance.now();

  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased).toLocaleString('ko-KR');
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

statNums.forEach((el) => countObserver.observe(el));

// ===== 문의 폼 제출 =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const agree = document.getElementById('agree').checked;

  if (!name || !phone || !agree) {
    formSuccess.textContent = '이름, 연락처 입력 및 개인정보 동의는 필수입니다.';
    formSuccess.classList.add('show');
    return;
  }

  formSuccess.textContent = '문의가 정상적으로 접수되었습니다. 담당자가 빠르게 연락드리겠습니다.';
  formSuccess.classList.add('show');
  contactForm.reset();
});
