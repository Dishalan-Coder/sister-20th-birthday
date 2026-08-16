const reasons = [
  "You can make me laugh even when I’m trying not to.",
  "You understand my weirdness better than almost anyone.",
  "Your heart is much bigger than you realize.",
  "You turn ordinary moments into memories.",
  "You always have your own style and your own way.",
  "You are stronger than the difficult days you’ve had.",
  "You care deeply about the people you love.",
  "Your smile changes the mood of me.",
  "You make my life a lot less boring.",
  "You keep growing without losing who you are.",
  "You are the perfect partner for random conversations.",
  "You make even our arguments become funny stories later.",
  "You have dreams that deserve to come true.",
  "You are brave enough to keep trying.",
  "You notice little things that other people miss on me.",
  "You are one of my safest places to be myself.",
  "You give me someone to protect, annoy, and be proud of.",
  "You have made the last 6 months better simply by being with me.",
  "Life gave me a sister and somehow also a lifelong friend.",
  "Because there is only one you—and that is more than enough."
];

const grid = document.getElementById('reasonGrid');
reasons.forEach((reason, index) => {
  const card = document.createElement('article');
  card.className = 'reason-card reveal';
  card.innerHTML = `
    <div class="reason-inner">
      <div class="reason-front"><strong>${String(index + 1).padStart(2, '0')}</strong><span>TAP TO REVEAL</span></div>
      <div class="reason-back"><p>${reason}</p></div>
    </div>`;
  card.addEventListener('click', () => card.classList.toggle('flipped'));
  grid.appendChild(card);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

const modal = document.getElementById('surpriseModal');
const surpriseBtn = document.getElementById('surpriseBtn');

const audio = document.getElementById('birthdayAudio');
const musicBtn = document.getElementById('musicBtn');

function updateMusicButton(isPlaying) {
  musicBtn.textContent = isPlaying ? '❚❚ Pause' : '♫ Music';
  musicBtn.classList.toggle('playing', isPlaying);
}

async function startBirthdayMusic(showAlert = false) {
  if (!audio.paused) return;

  try {
    await audio.play();
    updateMusicButton(true);
  } catch (e) {
    if (showAlert) {
      alert('Add a file named “birthday-song.mp3” to this folder to enable the music button.');
    }
  }
}

function openModal() {
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  startBirthdayMusic();
  launchConfetti(220);
}
function closeModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}
surpriseBtn.addEventListener('click', openModal);
document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

document.getElementById('confettiBtn').addEventListener('click', () => launchConfetti(300));

const cake = document.getElementById('cake');
function makeWish() {
  if (cake.classList.contains('blown')) return;
  cake.classList.add('blown');
  launchConfetti(420);
  const title = document.querySelector('.finale-card h2');
  title.textContent = 'Wish made! ✨';
  document.querySelector('.finale-card .hint').textContent = 'May this one come true.';
}
cake.addEventListener('click', makeWish);
cake.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') makeWish(); });

musicBtn.addEventListener('click', async () => {
  if (audio.paused) {
    await startBirthdayMusic(true);
  } else {
    audio.pause();
    updateMusicButton(false);
  }
});

const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const confettiColors = ['#ff4f91', '#ffb3cf', '#8e72c7', '#ffd166', '#73c9b8', '#ffffff'];
function launchConfetti(count = 180) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x: window.innerWidth / 2 + (Math.random() - .5) * 120,
      y: window.innerHeight * .25,
      vx: (Math.random() - .5) * 12,
      vy: Math.random() * -9 - 3,
      g: .16 + Math.random() * .12,
      r: Math.random() * 6 + 3,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - .5) * .25,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      life: 0,
      ttl: 180 + Math.random() * 100
    });
  }
  if (!animating) animateConfetti();
}
let animating = false;
function animateConfetti() {
  animating = true;
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles.forEach(p => {
    p.x += p.vx;
    p.vy += p.g;
    p.y += p.vy;
    p.rot += p.vr;
    p.life++;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
    ctx.restore();
  });
  particles = particles.filter(p => p.life < p.ttl && p.y < window.innerHeight + 30);
  if (particles.length) requestAnimationFrame(animateConfetti);
  else {
    animating = false;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

setTimeout(() => launchConfetti(130), 700);
