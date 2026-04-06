const salas = document.querySelectorAll('.sala');
const mensagensEl = document.getElementById('mensagens');
const form = document.getElementById('chat-form');
const nomeInput = document.getElementById('nome');
const mensagemInput = document.getElementById('mensagem');
const temaTitulo = document.getElementById('tema-titulo');

let temaAtual = 'lembrancas';

function escapeHtml(texto) {
  return String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function nomeTema(valor) {
  const nomes = {
    lembrancas: 'Lembranças',
    saude: 'Saúde',
    atividades: 'Atividades',
    musicas: 'Músicas',
  };
  return nomes[valor] || 'Sala';
}

async function carregarMensagens() {
  if (!mensagensEl) return;

  try {
    const resposta = await fetch(`api/carregar_mensagens.php?tema=${encodeURIComponent(temaAtual)}`);
    const mensagens = await resposta.json();
    const nomeAtual = (nomeInput?.value || '').trim();

    if (!Array.isArray(mensagens) || mensagens.length === 0) {
      mensagensEl.innerHTML = '<p class="chat-vazio">Ainda não há mensagens nessa sala.</p>';
      return;
    }

    mensagensEl.innerHTML = mensagens.map((msg) => {
      const propria = nomeAtual && msg.nome === nomeAtual;
      return `
        <article class="mensagem ${propria ? 'you' : ''}">
          <div class="meta">${escapeHtml(msg.nome)}</div>
          <div class="texto">${escapeHtml(msg.mensagem)}</div>
        </article>
      `;
    }).join('');

    mensagensEl.scrollTop = mensagensEl.scrollHeight;
  } catch (erro) {
    mensagensEl.innerHTML = '<p class="chat-vazio">Não foi possível carregar as mensagens agora.</p>';
  }
}

async function enviarMensagem(evento) {
  evento.preventDefault();

  const nome = nomeInput?.value.trim() || '';
  const mensagem = mensagemInput?.value.trim() || '';

  if (!nome || !mensagem) return;

  localStorage.setItem('mq_nome_chat', nome);

  const dados = new FormData();
  dados.append('nome', nome);
  dados.append('mensagem', mensagem);
  dados.append('tema', temaAtual);

  const resposta = await fetch('api/salvar_mensagem.php', { method: 'POST', body: dados });
  const resultado = await resposta.json();

  if (!resultado.success) {
    alert('Não foi possível enviar a mensagem.');
    return;
  }

  mensagemInput.value = '';
  mensagemInput.focus();
  carregarMensagens();
}

salas.forEach((sala) => {
  sala.addEventListener('click', () => {
    salas.forEach((item) => item.classList.remove('active'));
    sala.classList.add('active');
    temaAtual = sala.dataset.tema;
    if (temaTitulo) temaTitulo.textContent = nomeTema(temaAtual);
    carregarMensagens();
  });
});

if (nomeInput) {
  nomeInput.value = localStorage.getItem('mq_nome_chat') || '';
}

if (form) {
  form.addEventListener('submit', enviarMensagem);
}

if (temaTitulo) {
  temaTitulo.textContent = nomeTema(temaAtual);
}

setInterval(carregarMensagens, 5000);
carregarMensagens();
