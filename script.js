
const boldToggle = document.getElementById('boldToggle');
boldToggle.addEventListener('click', () => {
  document.body.classList.toggle('bold-text');
  boldToggle.classList.toggle('active');
});

const fontToggle = document.getElementById('customFontToggle');
fontToggle.addEventListener('click', () => {
  document.body.classList.toggle('lexend-font');
  fontToggle.classList.toggle('active');
});


document.querySelectorAll('.next-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const nextId = btn.getAttribute('data-next-section');
    if (nextId) document.querySelector(nextId).scrollIntoView({ behavior: 'smooth' });
  });
});


document.querySelectorAll('#sideNav a').forEach(dot => {
  dot.addEventListener('click', e => {
    e.preventDefault();
    const targetId = dot.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
 
  sections.forEach(sec => {
    if (sec.getBoundingClientRect().top < window.innerHeight - 100)
      sec.classList.add('visible');
  });


  const nav = document.querySelector('nav');
  if (window.scrollY > window.innerHeight - 100) {
    nav.classList.add('scrolled');
    document.body.classList.remove('home-nav');
  } else {
    nav.classList.remove('scrolled');
    document.body.classList.add('home-nav');
  }
 
const home = document.getElementById('home');
const facts = document.getElementById('facts');
const video = document.getElementById('video-bg');
const image = document.getElementById('image-bg');

if (home && facts && video && image) {
  const scrollY = window.scrollY;
  const homeHeight = home.offsetHeight;


  const fadeValue = Math.min(1, Math.max(0, (scrollY - homeHeight / 3) / homeHeight));
  video.style.opacity = 1 - fadeValue;
  image.style.opacity = fadeValue;
}


  
  const bgVideos = document.querySelectorAll('.bg-video');
  sections.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2) {
      sec.classList.add('active');
    } else {
      sec.classList.remove('active');
    }

   
    const y = window.scrollY;
    const h3 = document.getElementById('present').offsetTop;
    const h4 = document.getElementById('future').offsetTop;
    document.body.classList.toggle('white-nav', y >= h3 - 200 && y < h4 + 500);
  });

  document.querySelectorAll('#sideNav .dot').forEach(dot => dot.classList.remove('active'));

  let activeSectionId = '#home';
  sections.forEach(sec => {
    if (sec.getBoundingClientRect().top < window.innerHeight / 2) {
      activeSectionId = '#' + sec.id;
    }
  });

  const activeDot = document.querySelector(`.dot[data-section-id="${activeSectionId}"]`);
  if (activeDot) activeDot.classList.add('active');

  document.querySelectorAll('nav .nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === activeSectionId) {
      link.classList.add('active');
    }
  });
});


document.querySelectorAll('.speaker-icon').forEach(icon => {
  icon.addEventListener('click', () => {
    const box =
      icon.closest('.flip-card-back') ||
      icon.closest('.carousel-item div') ||
      icon.closest('.wide-past-card .card-content') ||
      icon.closest('.feature-card');
    if (!box) return;
    const text = box.textContent.trim();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
  });
});


const track = document.querySelector('.carousel-track');
const items = document.querySelectorAll('.carousel-item');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
let idx = 0;

function slide() {
  track.style.transform = `translateX(-${idx * 100}%)`;
}

if (prevBtn && nextBtn) {
  prevBtn.addEventListener('click', () => {
    idx = (idx > 0) ? idx - 1 : items.length - 1;
    slide();
  });

  nextBtn.addEventListener('click', () => {
    idx = (idx < items.length - 1) ? idx + 1 : 0;
    slide();
  });
}


document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('click', () => {
    const container = card.closest('.cards-container');

    if (card.classList.contains('active')) {
      card.classList.remove('active');
      container.classList.remove('active');
      return;
    }

    container.querySelectorAll('.flip-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
    container.classList.add('active');
  });
});

const revealElements = document.querySelectorAll('#past .reveal');

window.addEventListener('scroll', () => {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('visible');
    }
  });
});

if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = new SpeechRecognition();
  const micBtn = document.getElementById('micToggle');

  recognition.continuous = true;
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  let listening = false;

  micBtn.addEventListener('click', () => {
    if (!listening) {
      recognition.start();
      listening = true;
      micBtn.classList.add('active');
      speak('Voice control activated');
    } else {
      recognition.stop();
      listening = false;
      micBtn.classList.remove('active');
      speak('Voice control stopped');
    }
  });

  recognition.onresult = (event) => {
    const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
    console.log('Heard:', transcript);

    if (transcript.includes('home')) goToSection('#home');
    else if (transcript.includes('facts')) goToSection('#facts');
    else if (transcript.includes('past')) goToSection('#past');
    else if (transcript.includes('present')) goToSection('#present');
    else if (transcript.includes('future')) goToSection('#future');
    else if (transcript.includes('next')) scrollToNext();
    else if (transcript.includes('scroll down')) window.scrollBy({ top: 400, behavior: 'smooth' });
    else if (transcript.includes('scroll up')) window.scrollBy({ top: -400, behavior: 'smooth' });
  };

  recognition.onerror = (err) => {
    console.log('Speech recognition error:', err);
    micBtn.classList.remove('active');
    listening = false;
  };

  function goToSection(id) {
    const section = document.querySelector(id);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      speak(`Navigating to ${id.replace('#', '')}`);
    }
  }

  function scrollToNext() {
    const sections = [...document.querySelectorAll('section')];
    const current = sections.findIndex(sec => sec.getBoundingClientRect().top > -100);
    const next = sections[current + 1];
    if (next) {
      next.scrollIntoView({ behavior: 'smooth' });
      speak('Moving to next section');
    }
  }

  function speak(text) {
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1.05;
    utter.pitch = 1;
    window.speechSynthesis.speak(utter);
  }
} else {
  console.warn('Speech recognition not supported in this browser.');
}
