/* ============================================
   NOUSPR – Main Application Logic
   ============================================ */

// ---- DATA ----
const teamMembers = [
  {
    name: 'Jean-Pierre Habimana',
    role: 'Executive Director',
    bio: 'Jean-Pierre is a passionate advocate for the rights of people with psychosocial disabilities. With over 15 years of experience in human rights work across East Africa, he leads NOUSPR\'s strategic vision and coordinates with national and international stakeholders to drive systemic change.',
    email: 'jp.habimana@nouspr.rw',
    initials: 'JH',
    color: '#1E3A8A'
  },
  {
    name: 'Marie-Claire Uwimana',
    role: 'Legal Lead',
    bio: 'Marie-Claire heads our justice and rights protection programs. A trained lawyer with expertise in disability rights law, she provides legal aid to community members and engages with legislative processes to promote inclusive laws and policies.',
    email: 'mc.uwimana@nouspr.rw',
    initials: 'MU',
    color: '#7C3AED'
  },
  {
    name: 'Patrick Nkurunziza',
    role: 'Programs Manager',
    bio: 'Patrick oversees NOUSPR\'s health and community programs. His background in public health enables him to design evidence-based interventions that connect people with psychosocial disabilities to essential support services.',
    email: 'p.nkurunziza@nouspr.rw',
    initials: 'PN',
    color: '#059669'
  },
  {
    name: 'Diane Mukamana',
    role: 'Communications Officer',
    bio: 'Diane manages NOUSPR\'s public communications, media campaigns, and digital presence. She is instrumental in running anti-stigma campaigns and amplifying the voices of community members through storytelling and media engagement.',
    email: 'd.mukamana@nouspr.rw',
    initials: 'DM',
    color: '#DC2626'
  },
  {
    name: 'Emmanuel Bizimungu',
    role: 'Peer Support Coordinator',
    bio: 'Emmanuel coordinates our network of peer support facilitators across Rwanda. As a person with lived experience, he brings unique insight and empathy to the role, ensuring our support programs are truly community-centered.',
    email: 'e.bizimungu@nouspr.rw',
    initials: 'EB',
    color: '#D97706'
  },
  {
    name: 'Aline Ingabire',
    role: 'Research & Monitoring Lead',
    bio: 'Aline leads data collection, impact measurement, and research partnerships. Her work ensures that NOUSPR\'s programs are evidence-informed and that our advocacy efforts are backed by rigorous documentation of community needs and outcomes.',
    email: 'a.ingabire@nouspr.rw',
    initials: 'AI',
    color: '#0891B2'
  }
];

const stories = [
  {
    title: 'From Isolation to Independence',
    tag: 'Empowerment',
    excerpt: 'After years of being confined to her home, Jeannette found new purpose through NOUSPR\'s peer support program. Today she leads a community savings group and mentors others on their recovery journey.',
    color: 'linear-gradient(135deg, #667eea, #764ba2)'
  },
  {
    title: 'Fighting for Education Rights',
    tag: 'Education',
    excerpt: 'When Claude was denied admission to a secondary school because of his disability, NOUSPR\'s legal team stepped in. Today, Claude is pursuing a degree in computer science at university.',
    color: 'linear-gradient(135deg, #f093fb, #f5576c)'
  },
  {
    title: 'A Community That Understands',
    tag: 'Community',
    excerpt: 'Our anti-stigma campaign in Huye District reached over 3,000 people and led to the formation of two new community support groups. Community attitudes have shifted significantly.',
    color: 'linear-gradient(135deg, #4facfe, #00f2fe)'
  },
  {
    title: 'Reclaiming Dignity in Healthcare',
    tag: 'Health',
    excerpt: 'Through our advocacy, three health centers in Kigali now have trained staff in rights-based mental health care, improving the experience and outcomes for hundreds of patients.',
    color: 'linear-gradient(135deg, #43e97b, #38f9d7)'
  },
  {
    title: 'Employment Opens New Doors',
    tag: 'Livelihoods',
    excerpt: 'NOUSPR\'s vocational training partnership with local businesses has helped 45 people with psychosocial disabilities find sustainable employment in the last year alone.',
    color: 'linear-gradient(135deg, #fa709a, #fee140)'
  },
  {
    title: 'Policy Change at the National Level',
    tag: 'Advocacy',
    excerpt: 'Our submission to the national mental health policy review resulted in concrete amendments that protect the rights of people with psychosocial disabilities in institutional settings.',
    color: 'linear-gradient(135deg, #a18cd1, #fbc2eb)'
  }
];

const newsItems = [
  {
    date: 'March 15, 2026',
    title: 'NOUSPR Presents at East African Disability Rights Conference',
    excerpt: 'Executive Director Jean-Pierre Habimana delivered a keynote on peer-led advocacy models.'
  },
  {
    date: 'February 28, 2026',
    title: 'New Partnership with the Disability Rights Fund Announced',
    excerpt: 'A two-year collaboration to strengthen community-based monitoring of mental health services in Rwanda.'
  },
  {
    date: 'February 10, 2026',
    title: 'Anti-Stigma Campaign Launch in Musanze District',
    excerpt: 'Over 500 community members joined the opening event, featuring cultural performances and personal testimonies.'
  },
  {
    date: 'January 22, 2026',
    title: 'Annual Report 2025: Key Highlights',
    excerpt: 'NOUSPR reached a record 2,500 individuals and influenced 4 new policy initiatives in 2025.'
  },
  {
    date: 'January 5, 2026',
    title: 'Peer Support Training Graduates 20 New Facilitators',
    excerpt: 'The latest cohort of trained peer support workers will serve in 10 districts across Rwanda.'
  }
];

const galleryItems = [
  { caption: 'Community peer support meeting in Kigali', color: 'linear-gradient(135deg, #c7d2fe, #818cf8)' },
  { caption: 'Anti-stigma awareness march, Huye', color: 'linear-gradient(135deg, #fbcfe8, #f472b6)' },
  { caption: 'Legal aid workshop for community leaders', color: 'linear-gradient(135deg, #a7f3d0, #34d399)' },
  { caption: 'NOUSPR team at the East Africa Summit', color: 'linear-gradient(135deg, #fde68a, #f59e0b)' },
  { caption: 'Vocational training graduation ceremony', color: 'linear-gradient(135deg, #bfdbfe, #3b82f6)' },
  { caption: 'World Mental Health Day celebration', color: 'linear-gradient(135deg, #e9d5ff, #a78bfa)' }
];

// ---- SMART STICKY NAVBAR ----
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  let lastScrollY = 0;
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > lastScrollY && currentScrollY > 80) {
          navbar.classList.add('hidden');
        } else {
          navbar.classList.remove('hidden');
        }
        if (currentScrollY > 10) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        lastScrollY = currentScrollY;
        ticking = false;
      });
      ticking = true;
    }
  });
})();

// ---- HAMBURGER MENU ----
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileNav = document.getElementById('mobileNav');

hamburgerBtn.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  hamburgerBtn.classList.toggle('open');
  hamburgerBtn.setAttribute('aria-expanded', isOpen);
});

// ---- SPA NAVIGATION ----
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target page
  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  // Update nav active states
  document.querySelectorAll('.navbar__links a, .navbar__mobile a').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === page) link.classList.add('active');
  });

  // Close mobile nav
  mobileNav.classList.remove('open');
  hamburgerBtn.classList.remove('open');
  hamburgerBtn.setAttribute('aria-expanded', 'false');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Trigger scroll animations for new page
  setTimeout(observeAnimations, 100);

  // Re-run counters on home page
  if (page === 'home') {
    setTimeout(animateCounters, 300);
  }
}

// ---- ANIMATED COUNTERS ----
let countersAnimated = false;

function animateCounters() {
  const counters = document.querySelectorAll('.impact-card__number[data-target]');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString() + '+';
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString() + '+';
      }
    };
    counter.textContent = '0';
    requestAnimationFrame(updateCounter);
  });
}

// ---- SCROLL ANIMATIONS ----
function observeAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-on-scroll:not(.visible)').forEach(el => {
    observer.observe(el);
  });
}

// ---- INTERACTIVE TABS ----
function switchTab(tab) {
  // Update buttons
  document.querySelectorAll('.tabs__btn').forEach(btn => {
    btn.classList.remove('active');
    btn.setAttribute('aria-selected', 'false');
  });
  document.getElementById('tab-btn-' + tab).classList.add('active');
  document.getElementById('tab-btn-' + tab).setAttribute('aria-selected', 'true');

  // Update panels
  document.querySelectorAll('.tabs__panel').forEach(panel => panel.classList.remove('active'));
  document.getElementById('tab-' + tab).classList.add('active');

  // Re-trigger animations
  setTimeout(observeAnimations, 50);
}

// ---- TEAM CARDS ----
function renderTeamCards() {
  const grid = document.getElementById('teamGrid');
  grid.innerHTML = teamMembers.map((member, i) => `
    <div class="team-card animate-on-scroll" onclick="toggleBio(this)" tabindex="0"
         role="button" aria-label="View ${member.name}'s bio"
         onkeydown="if(event.key==='Enter')toggleBio(this)">
      <div class="team-card__img-placeholder" style="background: linear-gradient(135deg, ${member.color}22, ${member.color}44);">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="38" r="20" fill="${member.color}55"/>
          <ellipse cx="50" cy="82" rx="32" ry="22" fill="${member.color}44"/>
          <text x="50" y="44" text-anchor="middle" font-size="18" font-weight="700" fill="${member.color}" font-family="Merriweather,serif">${member.initials}</text>
        </svg>
      </div>
      <div class="team-card__info">
        <h4>${member.name}</h4>
        <span class="role">${member.role}</span>
      </div>
      <div class="team-card__overlay">
        <p>${member.bio}</p>
        <a href="mailto:${member.email}">✉️ Contact ${member.name.split(' ')[0]}</a>
      </div>
    </div>
  `).join('');
}

function toggleBio(card) {
  // On mobile, use click toggle since hover doesn't work well
  if (window.innerWidth <= 768) {
    card.classList.toggle('show-bio');
  }
}

// ---- STORY CARDS ----
function renderStoryCards() {
  const grid = document.getElementById('storiesGrid');
  grid.innerHTML = stories.map((story, i) => `
    <article class="story-card animate-on-scroll">
      <div class="story-card__img" style="background: ${story.color}; display: flex; align-items: center; justify-content: center;">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="15" width="60" height="45" rx="6" fill="rgba(255,255,255,0.2)" stroke="rgba(255,255,255,0.5)" stroke-width="2"/>
          <path d="M30 35 L50 35 M30 42 L45 42" stroke="rgba(255,255,255,0.6)" stroke-width="2" stroke-linecap="round"/>
          <circle cx="55" cy="52" r="6" fill="rgba(255,255,255,0.3)"/>
        </svg>
      </div>
      <div class="story-card__body">
        <span class="story-card__tag">${story.tag}</span>
        <h3>${story.title}</h3>
        <p>${story.excerpt}</p>
        <a href="#" class="story-card__link" onclick="showToast('Full story coming soon!'); return false;">
          Read Story <span>→</span>
        </a>
      </div>
    </article>
  `).join('');
}

// ---- NEWS ITEMS ----
function renderNewsItems() {
  const list = document.getElementById('newsList');
  list.innerHTML = newsItems.map(item => `
    <article class="news-item animate-on-scroll">
      <div class="news-item__date">${item.date}</div>
      <h4>${item.title}</h4>
      <p>${item.excerpt}</p>
    </article>
  `).join('');
}

// ---- GALLERY ----
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = galleryItems.map(item => `
    <div class="gallery-item animate-on-scroll" style="background: ${item.color};">
      <div class="gallery-item__caption">${item.caption}</div>
    </div>
  `).join('');
}

// ---- MULTI-STEP DONATION FORM ----
let donationState = {
  currency: 'USD',
  amount: 50,
  name: '',
  email: '',
  message: ''
};

function setCurrency(currency) {
  donationState.currency = currency;
  document.getElementById('curr-usd').classList.toggle('active', currency === 'USD');
  document.getElementById('curr-rwf').classList.toggle('active', currency === 'RWF');

  // Update amount buttons text
  const symbol = currency === 'USD' ? '$' : 'Fr ';
  const amounts = currency === 'USD' ? [10, 50, 100] : [5000, 25000, 50000];
  const buttons = document.querySelectorAll('.amount-btn');
  buttons.forEach((btn, i) => {
    const amt = amounts[i];
    btn.dataset.amount = amt;
    btn.textContent = symbol + amt.toLocaleString();
    btn.classList.toggle('active', amt === donationState.amount);
  });

  // If current amount doesn't match any preset
  if (!amounts.includes(donationState.amount)) {
    buttons.forEach(b => b.classList.remove('active'));
  }
}

function selectAmount(amount) {
  donationState.amount = amount;
  document.querySelectorAll('.amount-btn').forEach(btn => {
    btn.classList.toggle('active', parseInt(btn.dataset.amount) === amount);
  });
  document.getElementById('custom-amount').value = '';
}

function customAmount(value) {
  if (value) {
    donationState.amount = parseInt(value);
    document.querySelectorAll('.amount-btn').forEach(btn => btn.classList.remove('active'));
  }
}

function donateNext(step) {
  // Validate step 2
  if (step === 3) {
    const name = document.getElementById('donor-name').value.trim();
    const email = document.getElementById('donor-email').value.trim();
    if (!name || !email) {
      showToast('Please fill in your name and email.', 'error');
      return;
    }
    if (!email.includes('@')) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    donationState.name = name;
    donationState.email = email;
    donationState.message = document.getElementById('donor-message').value.trim();
  }

  // Switch steps
  document.querySelectorAll('.donate-form__step').forEach(s => s.classList.remove('active'));
  document.getElementById('donate-step-' + step).classList.add('active');

  // Update indicators
  for (let i = 1; i <= 3; i++) {
    const ind = document.getElementById('step-ind-' + i);
    ind.classList.remove('active', 'completed');
    if (i < step) ind.classList.add('completed');
    else if (i === step) ind.classList.add('active');
  }

  // Process donation on step 3
  if (step === 3) {
    document.getElementById('donate-processing').style.display = 'block';
    document.getElementById('donate-success').style.display = 'none';

    setTimeout(() => {
      const symbol = donationState.currency === 'USD' ? '$' : 'Fr ';
      document.getElementById('donate-amount-display').textContent = symbol + donationState.amount.toLocaleString() + ' ' + donationState.currency;
      document.getElementById('donate-email-display').textContent = donationState.email;
      document.getElementById('donate-processing').style.display = 'none';
      document.getElementById('donate-success').style.display = 'block';
    }, 2500);
  }
}

function resetDonation() {
  donationState = { currency: 'USD', amount: 50, name: '', email: '', message: '' };
  document.getElementById('donor-name').value = '';
  document.getElementById('donor-email').value = '';
  document.getElementById('donor-message').value = '';
  document.getElementById('custom-amount').value = '';
  setCurrency('USD');
  selectAmount(50);
  donateNext(1);
}

// ---- NEWSLETTER ----
function subscribeNewsletter(e) {
  e.preventDefault();
  const emailInput = document.getElementById('newsletter-email');
  const email = emailInput.value.trim();
  if (email && email.includes('@')) {
    showToast('Thank you for subscribing! 🎉', 'success');
    emailInput.value = '';
  } else {
    showToast('Please enter a valid email.', 'error');
  }
}

// ---- TOAST ----
function showToast(message, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast' + (type ? ' ' + type : '');
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ---- INITIALIZATION ----
document.addEventListener('DOMContentLoaded', () => {
  renderTeamCards();
  renderStoryCards();
  renderNewsItems();
  renderGallery();

  // Initial scroll animation setup
  observeAnimations();

  // Animate counters when impact section becomes visible
  const impactSection = document.querySelector('.impact-section');
  if (impactSection) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countersAnimated) {
          countersAnimated = true;
          animateCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    counterObserver.observe(impactSection);
  }
});
