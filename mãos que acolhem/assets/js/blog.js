const STORAGE_KEY = 'mq_posts';

const exemploPosts = [
  {
    titulo: 'Lembranças da Dona Helena',
    categoria: 'Lembranças',
    texto: 'Hoje reunimos histórias da Dona Helena, que trouxe fotos de sua juventude. Relembramos músicas que marcaram sua vida e percebemos como contar histórias fortalece vínculos e bem-estar.',
    data: '01/11/2025'
  },
  {
    titulo: 'Roda de música e canto',
    categoria: 'Atividades',
    texto: 'Na tarde de ontem fizemos uma roda de música com violão, canções populares e muita alegria. Muitos residentes cantaram junto e isso trouxe leveza ao dia.',
    data: '29/10/2025'
  },
  {
    titulo: 'Dica de saúde: hidratação no verão',
    categoria: 'Saúde',
    texto: 'Lembramos a importância de beber água regularmente, mesmo sem sede. Copos por perto, horários fixos e frutas ricas em água ajudam bastante.',
    data: '25/10/2025'
  }
];

function escapeHtml(str) {
  return String(str || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function inicializarStorage() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(exemploPosts));
  }
}

function obterPosts() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function carregarPosts() {
  const listaEl = document.getElementById('lista-posts');
  if (!listaEl) return;

  const posts = obterPosts();
  listaEl.innerHTML = '';

  if (posts.length === 0) {
    listaEl.innerHTML = '<p class="post-card">Nenhuma publicação ainda.</p>';
    return;
  }

  posts.forEach((post, indice) => {
    const card = document.createElement('article');
    card.className = 'post-card';
    card.innerHTML = `
      <h3>${escapeHtml(post.titulo)}</h3>
      <div class="post-meta">${escapeHtml(post.categoria)} • ${escapeHtml(post.data)}</div>
      <p class="post-excerpt">${escapeHtml(post.texto.slice(0, 180))}${post.texto.length > 180 ? '...' : ''}</p>
      <div class="post-actions">
        <a class="btn secondary" href="post.html?id=${indice}">Ler mais</a>
      </div>
    `;
    listaEl.appendChild(card);
  });
}

function salvarPost() {
  const tituloEl = document.getElementById('post-titulo');
  const categoriaEl = document.getElementById('post-categoria');
  const textoEl = document.getElementById('post-texto');

  const titulo = tituloEl?.value.trim() || '';
  const categoria = categoriaEl?.value || 'Lembranças';
  const texto = textoEl?.value.trim() || '';

  if (!titulo || !texto) {
    alert('Preencha o título e o texto da publicação.');
    return;
  }

  const posts = obterPosts();
  posts.unshift({
    titulo,
    categoria,
    texto,
    data: new Date().toLocaleDateString('pt-BR'),
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  tituloEl.value = '';
  textoEl.value = '';
  categoriaEl.value = 'Lembranças';
  carregarPosts();
}

function carregarPostIndividual() {
  const container = document.getElementById('post-container');
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const posts = obterPosts();
  const post = posts[id];

  if (!post) {
    container.innerHTML = `
      <article class="post-card">
        <h1>Post não encontrado</h1>
        <p>Esta publicação não existe mais.</p>
        <p><a class="btn secondary" href="indexBlog.html">Voltar ao blog</a></p>
      </article>
    `;
    return;
  }

  container.innerHTML = `
    <article class="post-card post-card--single">
      <h1>${escapeHtml(post.titulo)}</h1>
      <div class="post-meta">${escapeHtml(post.categoria)} • ${escapeHtml(post.data)}</div>
      <div class="post-body">${escapeHtml(post.texto)}</div>
      <p><a class="btn secondary" href="indexBlog.html">Voltar ao blog</a></p>
    </article>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  inicializarStorage();

  const btnPublicar = document.getElementById('btnPublicar');
  if (btnPublicar) {
    carregarPosts();
    btnPublicar.addEventListener('click', salvarPost);
  }

  if (document.getElementById('post-container')) {
    carregarPostIndividual();
  }
});
