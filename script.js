const modal = document.getElementById('modalCadastro');
const inputPlano = document.getElementById('planoEscolhido');
const badgePlano = document.getElementById('modalPlanoBadge');

function abrirModal(plano) {
  inputPlano.value = plano;
  badgePlano.textContent = plano;
  modal.classList.add('active');
}

function fecharModal() {
  modal.classList.remove('active');
}

// Fecha o modal ao clicar fora da caixa
modal.addEventListener('click', function (e) {
  if (e.target === modal) {
    fecharModal();
  }
});

// Fecha o modal ao pressionar a tecla ESC
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    fecharModal();
  }
});

function enviarWhatsApp(e) {
  e.preventDefault();

  const plano = inputPlano.value;
  const nome = document.getElementById('nome').value.trim();
  const idade = document.getElementById('idade').value.trim();
  const altura = document.getElementById('altura').value.trim();
  const peso = document.getElementById('peso').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const email = document.getElementById('email').value.trim();

  const mensagem =
    `Olá! Tenho interesse no treinamento de impulsão da *Impulse Lab*.\n\n` +
    `*Plano escolhido:* ${plano}\n\n` +
    `*Meus dados:*\n` +
    `• *Nome:* ${nome}\n` +
    `• *Idade:* ${idade} anos\n` +
    `• *Altura:* ${altura} m\n` +
    `• *Peso:* ${peso} kg\n` +
    `• *Telefone:* ${telefone}\n` +
    `• *E-mail:* ${email}`;

  const textoCodificado = encodeURIComponent(mensagem);
  const urlWhatsApp = `https://api.whatsapp.com/send/?phone=%2B5541992247758&text=${textoCodificado}&type=phone_number&app_absent=0`;

  window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
  fecharModal();
}