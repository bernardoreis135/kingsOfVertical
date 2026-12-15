const WHATSAPP_NUMBER = '5541992247758';

// Caminhos das imagens na pasta public na raiz do projeto
const PUBLIC_IMAGES = {
  imgGaleria1: 'public/WhatsApp Image 2026-12-15 at 11.36.54.jpeg',
  imgGaleria2: 'public/WhatsApp Image 2026-12-15 at 11.36.55 (2).jpeg',
  imgGaleria3: 'public/WhatsApp Image 2026-12-15 at 11.36.55.jpeg',
  imgBioPrincipal: 'public/WhatsApp Image 2026-12-15 at 11.36.56.jpeg',
  imgBioSub1: 'public/WhatsApp Image 2026-12-15 at 11.36.55 (3).jpeg',
  imgBioSub2: 'public/WhatsApp Image 2026-12-15 at 11.36.55 (1).jpeg'
};

Object.entries(PUBLIC_IMAGES).forEach(([id, path]) => {
  const imgEl = document.getElementById(id);
  if (imgEl && !imgEl.getAttribute('src')) {
    imgEl.src = path;
  }
});

// Ano automático no rodapé
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Header dinâmico no scroll e menu mobile
const header = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (header) {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Animação de entrada (Scroll Reveal) e barras do Hero HUD
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.querySelectorAll('.hud-bar i').forEach(bar => {
        bar.style.width = bar.dataset.width;
      });
    }
  });
}, { threshold: 0.14 });

revealEls.forEach(el => observer.observe(el));

// Tabs interativas de modalidade (Vôlei / Basquete)
const sportContent = {
  ambos: {
    p1: 'Ativação das fibras de contração rápida (Tipo II) para transformar força bruta em velocidade de saída do solo.',
    t1: '↗ Aceleração concêntrica máxima',
    p2: 'Redução do tempo de contato no chão com saltos reativos, barreiras e controle seguro da aterrissagem.',
    t2: '⚡ Menor tempo de contato no solo',
    p3: 'Combinação de fibras Tipo I e Tipo II nos níveis avançados para manter impulsão alta até o último set ou quarto.',
    t3: '🔋 Impulsão sustentada até o fim'
  },
  volei: {
    p1: 'Potência vertical para passada de ataque (3 a 4 passos) com conversão rápida de velocidade horizontal em altura.',
    t1: '🏐 Alcance máximo no ataque e saque',
    p2: 'Reatividade lateral e saltos duplos consecutivos para tempo de bloqueio e leitura rápida na rede.',
    t2: '⚡ Bloqueio rápido e rebotes ágeis',
    p3: 'Resistência explosiva de membros inferiores para manter o ponto de contato elevado até o 5º set.',
    t3: '🔋 Mesma impulsão no 5º set'
  },
  basquete: {
    p1: 'Explosão bilateral para rebotes disputados e decolagem unilateral potente para bandejas e enterradas.',
    t1: '🏀 Decolagem em 1 ou 2 apoios',
    p2: 'Primeiro passo explosivo, frenagem brusca (penultimate step) e estabilidade na aterrissagem após contato.',
    t2: '⚡ Troca rápida de direção e reação',
    p3: 'Sustentação de potência e salto repetido sob fadiga metabólica nos minutos finais do 4º quarto.',
    t3: '🔋 Explosão nos minutos decisivos'
  }
};

document.querySelectorAll('.sport-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sport-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const data = sportContent[tab.dataset.sport];
    document.getElementById('pillar1Text').textContent = data.p1;
    document.getElementById('pillar1Tag').textContent = data.t1;
    document.getElementById('pillar2Text').textContent = data.p2;
    document.getElementById('pillar2Tag').textContent = data.t2;
    document.getElementById('pillar3Text').textContent = data.p3;
    document.getElementById('pillar3Tag').textContent = data.t3;
  });
});

// Calculadora interativa de impulsão vertical
const reachStand = document.getElementById('reachStand');
const reachJump = document.getElementById('reachJump');
const expLevel = document.getElementById('expLevel');
const vertResult = document.getElementById('vertResult');
const vertGoal = document.getElementById('vertGoal');
const planRec = document.getElementById('planRecommendation');
const calcActionBtn = document.getElementById('calcActionBtn');

let recommendedPlanData = {
  plan: 'Plano Prata — Explosão',
  duration: '2 meses (8 semanas)',
  price: 'R$ 44,90'
};

function updateJumpCalculator() {
  const stand = Number(reachStand.value) || 0;
  const jump = Number(reachJump.value) || 0;
  const diff = Math.max(0, jump - stand);
  const level = expLevel.value;

  vertResult.textContent = diff + ' cm';

  if (level === 'iniciante' || diff < 45) {
    vertGoal.textContent = '+6 a 10 cm';
    planRec.innerHTML = 'Recomendação: <strong>Plano Bronze (1 Mês)</strong> — ideal para construir base articular, mecânica de aterrissagem e ativação inicial de fibras Tipo II.';
    calcActionBtn.textContent = 'Adquirir Plano Bronze (R$ 29,90)';
    recommendedPlanData = { plan: 'Plano Bronze — Fundação', duration: '1 mês (4 semanas)', price: 'R$ 29,90' };
  } else if (level === 'intermediario' || diff < 68) {
    vertGoal.textContent = '+8 a 14 cm';
    planRec.innerHTML = 'Recomendação: <strong>Plano Prata (2 Meses)</strong> — ideal para evoluir de potência base para pliometria reativa e saltos com aproximação.';
    calcActionBtn.textContent = 'Adquirir Plano Prata (R$ 44,90)';
    recommendedPlanData = { plan: 'Plano Prata — Explosão', duration: '2 meses (8 semanas)', price: 'R$ 44,90' };
  } else {
    vertGoal.textContent = '+10 a 16 cm';
    planRec.innerHTML = 'Recomendação: <strong>Plano Ouro (3 Meses)</strong> — macrociclo completo de alto rendimento unindo resistência (Tipo I) e explosão máxima (Tipo II).';
    calcActionBtn.textContent = 'Adquirir Plano Ouro (R$ 59,90)';
    recommendedPlanData = { plan: 'Plano Ouro — Alto Rendimento', duration: '3 meses (12 semanas)', price: 'R$ 59,90' };
  }
}

if (reachStand && reachJump && expLevel) {
  [reachStand, reachJump, expLevel].forEach(el => el.addEventListener('input', updateJumpCalculator));
}

// FAQ Accordion
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// Modal de Seleção de Plano -> Direcionamento direto para o WhatsApp
const planModal = document.getElementById('planModal');
const modalClose = document.getElementById('modalClose');
const checkoutForm = document.getElementById('checkoutForm');

function openPlanModal(plan, duration, price) {
  document.getElementById('modalTitle').textContent = plan;
  document.getElementById('modalDuration').textContent = 'Duração: ' + duration;
  document.getElementById('modalPrice').textContent = price;
  planModal.classList.add('open');
}

document.querySelectorAll('.select-plan').forEach(btn => {
  btn.addEventListener('click', () => {
    openPlanModal(btn.dataset.plan, btn.dataset.duration, btn.dataset.price);
  });
});

if (calcActionBtn) {
  calcActionBtn.addEventListener('click', () => {
    openPlanModal(recommendedPlanData.plan, recommendedPlanData.duration, recommendedPlanData.price);
  });
}

if (modalClose && planModal) {
  modalClose.addEventListener('click', () => planModal.classList.remove('open'));
  planModal.addEventListener('click', (e) => {
    if (e.target === planModal) planModal.classList.remove('open');
  });
}

if (checkoutForm) {
  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('athleteName').value.trim();
    const sport = document.getElementById('athleteSport').value;
    const plan = document.getElementById('modalTitle').textContent;
    const price = document.getElementById('modalPrice').textContent;

    const message = encodeURIComponent(
      `Olá Bernardo! Meu nome é ${name}, pratico ${sport} e quero adquirir o *${plan}* (${price}) da Kings of Vertical.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener');
    planModal.classList.remove('open');
  });
}