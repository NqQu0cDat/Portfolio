const english = document.documentElement.lang === 'en';
const text = (vi, en) => (english ? en : vi);
const navShell = document.querySelector('.nav-shell');
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-links');
const navLinks = [...menu.querySelectorAll('a[href^="#"]')];
const navSections = navLinks.map((link) => ({
  link,
  target: document.getElementById(link.hash.slice(1)),
}));
const mobileLayout = window.matchMedia('(max-width: 900px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setMenu(open, restoreFocus = false) {
  menu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? text('Đóng menu', 'Close menu') : text('Mở menu', 'Open menu'));
  if (restoreFocus) menuToggle.focus();
}

function syncMenuLayout() {
  const focused = document.activeElement;
  menuToggle.hidden = !mobileLayout.matches;
  navShell.classList.toggle('menu-ready', mobileLayout.matches);
  setMenu(false);
  if (mobileLayout.matches && menu.contains(focused)) menuToggle.focus();
  if (!mobileLayout.matches && focused === menuToggle) navLinks[0].focus();
}

menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
mobileLayout.addEventListener('change', syncMenuLayout);
syncMenuLayout();

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) setMenu(false, true);
});

document.addEventListener('click', (event) => {
  if (menu.classList.contains('open') && !navShell.contains(event.target)) {
    setMenu(false, menu.contains(document.activeElement));
  }
});

navShell.addEventListener('focusout', (event) => {
  if (event.relatedTarget && !navShell.contains(event.relatedTarget)) setMenu(false);
});

navSections.forEach(({ link, target }) => {
  target.tabIndex = -1;
  link.addEventListener('click', () => {
    if (!menu.classList.contains('open')) return;
    setMenu(false);
    target.focus({ preventScroll: true });
  });
});

const progress = document.getElementById('progress');
let currentLink;

function updateScrollUI() {
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const position = Math.max(0, window.scrollY);
  const fraction = scrollHeight > 0 ? Math.min(position / scrollHeight, 1) : 0;
  progress.style.transform = `scaleX(${fraction})`;
  navShell.classList.toggle('scrolled', position > 36);

  const scrollPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  const marker = Math.max(navShell.getBoundingClientRect().bottom, scrollPadding) + 24;
  let selected = navSections[0].link;
  for (const { link, target } of navSections) {
    if (target.getBoundingClientRect().top > marker) break;
    selected = link;
  }
  if (fraction === 1) selected = navSections.at(-1).link;
  if (selected !== currentLink) {
    currentLink?.removeAttribute('aria-current');
    navLinks[0].removeAttribute('aria-current');
    selected.setAttribute('aria-current', 'location');
    currentLink = selected;
  }
}

let scrollFrame = 0;
function queueScrollUpdate() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = 0;
    updateScrollUI();
  });
}

window.addEventListener('scroll', queueScrollUpdate, { passive: true });
window.addEventListener('resize', queueScrollUpdate);
window.addEventListener('pageshow', queueScrollUpdate);
updateScrollUI();

const typingElement = document.getElementById('typing-role');
const roles = ['Data Analyst', 'Business Analyst', 'Data Operations', 'Master Data'];
let roleIndex = 0;
let characterIndex = roles[0].length;
let deleting = true;
let typingTimer;

function typeRole() {
  const role = roles[roleIndex];
  characterIndex += deleting ? -1 : 1;
  typingElement.textContent = role.slice(0, characterIndex);

  let delay = deleting ? 55 : 85;
  if (characterIndex === 0) {
    roleIndex = (roleIndex + 1) % roles.length;
    deleting = false;
    delay = 180;
  } else if (characterIndex === role.length) {
    deleting = true;
    delay = 1400;
  }
  typingTimer = setTimeout(typeRole, delay);
}

function syncTyping() {
  clearTimeout(typingTimer);
  if (reducedMotion.matches) {
    roleIndex = 0;
    characterIndex = roles[0].length;
    deleting = true;
    typingElement.textContent = roles[0];
  } else if (!document.hidden) {
    typingTimer = setTimeout(typeRole, 900);
  }
}

reducedMotion.addEventListener('change', syncTyping);
document.addEventListener('visibilitychange', syncTyping);
syncTyping();

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach((section) => observer.observe(section));
}

if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.skill-card, .project-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (reducedMotion.matches) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
    });
  });
}

const techMarquee = document.querySelector('.tech-marquee');
if (techMarquee) {
  const track = techMarquee.querySelector('.marquee-track');
  const group = track.firstElementChild;
  for (let copy = 0; copy < 2; copy += 1) {
    const duplicate = group.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    track.append(duplicate);
  }
  techMarquee.classList.add('is-animated');
}

const projectFilters = document.querySelector('.project-filters');
const projectCards = [...document.querySelectorAll('.project-card[data-category]')];
const projectStatus = document.getElementById('project-status');

function setPressedButton(group, selected) {
  for (const button of group.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button === selected));
  }
}

projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  const filter = button.dataset.filter;
  setPressedButton(projectFilters, button);
  let visibleCount = 0;
  for (const card of projectCards) {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
    if (!card.hidden) visibleCount += 1;
  }
  projectStatus.textContent = `${button.textContent.trim()} · ${visibleCount} ${text('dự án', visibleCount === 1 ? 'project' : 'projects')}.`;
  queueScrollUpdate();
});
projectFilters.hidden = false;

const contactForm = document.getElementById('contact-form');
const contactEmail = document.getElementById('contact-email');
const messageField = contactForm.elements.namedItem('message');
const charCount = document.getElementById('char-count');
const formStatus = document.getElementById('form-status');
const emailBase = contactEmail.getAttribute('href');

messageField.addEventListener('input', () => {
  charCount.textContent = String(messageField.value.length);
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(contactForm);
  const body = [
    `${text('Họ và tên', 'Full name')}: ${fields.get('from_name').trim()}`,
    `Email: ${fields.get('from_email').trim()}`,
    `${text('Công ty', 'Company')}: ${fields.get('company').trim() || '—'}`,
    `${text('Loại cơ hội', 'Opportunity type')}: ${fields.get('opportunity') || text('Chưa xác định', 'Not specified')}`,
    '',
    fields.get('message').trim().replace(/\r?\n/g, '\r\n'),
  ].join('\r\n');

  const subject = encodeURIComponent(text('Liên hệ từ portfolio', 'Contact from portfolio'));
  formStatus.textContent = text(
    'Hãy kiểm tra bản nháp trong ứng dụng email và bấm gửi. Bạn cũng có thể dùng địa chỉ email bên cạnh.',
    'Check the draft in your email app and press send. You can also use the email address shown here.',
  );
  window.location.href = `${emailBase}?subject=${subject}&body=${encodeURIComponent(body.toWellFormed ? body.toWellFormed() : body)}`;
});

contactForm.hidden = false;
