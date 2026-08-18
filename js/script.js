const facilities = [
  {
    title: 'Markazi Jamia Masjid',
    detail: 'A central community facility in the ECHS plan.',
    code: 'FAC / 01',
    icon: '⌂',
    position: 'center',
    image: 'assets/jamia_masjid.jpg'
  },
  {
    title: 'Roots Millennium School',
    detail: 'ECHS Campus listed among the Society’s facilities.',
    code: 'FAC / 02',
    icon: '▥',
    position: 'center',
    image: 'assets/school.jpg'
  },
  {
    title: 'M-I Motorway connectivity',
    detail: 'Joint Venture access via Sangjani Interchange.',
    code: 'INF / 03',
    icon: '→',
    position: 'center',
    image: 'assets/motorway.jpg'
  },
  {
    title: 'RO water filtration plant',
    detail: 'A planned resource for everyday community life.',
    code: 'INF / 04',
    icon: '◌',
    position: 'center',
    image: 'assets/water-filtration.jpg'
  },
  {
    title: 'Green environment',
    detail: 'Horticulture and planted spaces shape the neighbourhood.',
    code: 'ENV / 05',
    icon: '✳',
    position: 'center',
    image: 'assets/green-space.jpg'
  }
];

const header = document.querySelector('#site-header');
const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('#mobile-nav');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  mobileNav.hidden = !open;
  menuToggle.classList.toggle('is-open', open);
}

menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
mobileNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 32);
}, { passive: true });

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((node) => revealObserver.observe(node));

let countersStarted = false;
const aboutSection = document.querySelector('#about');
const counterObserver = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting || countersStarted) return;
  countersStarted = true;
  document.querySelectorAll('[data-count]').forEach((counter) => {
    const target = Number(counter.dataset.count);
    const start = performance.now();
    const duration = 1200;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = Math.round((1 - Math.pow(1 - progress, 3)) * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.25 });
counterObserver.observe(aboutSection);

document.querySelectorAll('.facility-item').forEach((button) => {
  button.addEventListener('click', () => {
    const facility = facilities[Number(button.dataset.index)];
    document.querySelectorAll('.facility-item').forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    document.querySelector('#facility-visual img').src = facility.image;
    document.querySelector('#facility-visual img').alt = facility.title;
    document.querySelector('#facility-visual img').style.objectPosition = facility.position;
    document.querySelector('#facility-code').textContent = facility.code;
    document.querySelector('#facility-index').textContent = `0${Number(button.dataset.index) + 1} / 05`;
    document.querySelector('#facility-icon').textContent = facility.icon;
    document.querySelector('#facility-title').textContent = facility.title;
    document.querySelector('#facility-detail').textContent = facility.detail;
  });
});

const galleryItems = [...document.querySelectorAll('.gallery-item')];
const filters = [...document.querySelectorAll('.filter')];
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const lightboxTitle = document.querySelector('#lightbox-title');
const lightboxCategory = document.querySelector('#lightbox-category');

function renderGallery(category) {
  galleryItems.forEach((item) => {
    item.hidden = category !== 'All' && item.dataset.category !== category;
  });
}

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    filters.forEach((item) => {
      const active = item === filter;
      item.classList.toggle('active', active);
      item.setAttribute('aria-selected', String(active));
    });
    renderGallery(filter.dataset.filter);
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove('modal-open');
}

galleryItems.forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImage.src = item.dataset.src;
    lightboxImage.alt = item.dataset.alt;
    lightboxTitle.textContent = item.dataset.title;
    lightboxCategory.textContent = item.dataset.category;
    lightbox.hidden = false;
    document.body.classList.add('modal-open');
  });
});

document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    setMenu(false);
    if (!lightbox.hidden) closeLightbox();
  }
});

const notice = document.querySelector('#document-notice');
document.querySelectorAll('[data-doc]').forEach((button) => {
  button.addEventListener('click', () => {
    notice.querySelector('span').textContent = `${button.dataset.action} is not available yet for ${button.dataset.doc}. Official documents will be published here when supplied by ECHS.`;
    notice.hidden = false;
  });
});
notice.querySelector('button').addEventListener('click', () => { notice.hidden = true; });

document.querySelectorAll('.faq-question').forEach((question) => {
  question.addEventListener('click', () => {
    const expanded = question.getAttribute('aria-expanded') === 'true';
    document.querySelectorAll('.faq-question').forEach((item) => item.setAttribute('aria-expanded', 'false'));
    document.querySelectorAll('.faq-answer').forEach((item) => item.classList.remove('open'));
    if (!expanded) {
      question.setAttribute('aria-expanded', 'true');
      question.nextElementSibling.classList.add('open');
    }
  });
});