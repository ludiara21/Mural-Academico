// Web Component nativo: apresenta cada comunicado com HTML semântico.
class AvisoCard extends HTMLElement {
  connectedCallback() { this.renderizar(); }
  set comunicado(dados) { this._comunicado = dados; this.renderizar(); }
  renderizar() {
    if (!this._comunicado) return;
    const { titulo, categoria, descricao, data } = this._comunicado;
    this.replaceChildren();
    const artigo = document.createElement('article'); artigo.className = 'cartao';
    const etiqueta = document.createElement('span'); etiqueta.className = 'etiqueta'; etiqueta.textContent = categoria;
    const h3 = document.createElement('h2'); h3.textContent = titulo;
    const p = document.createElement('p'); p.textContent = descricao;
    const pequeno = document.createElement('p'); pequeno.className = 'data'; pequeno.textContent = `Publicado em ${data}`;
    artigo.append(etiqueta, h3, p, pequeno); this.append(artigo);
  }
}
customElements.define('aviso-card', AvisoCard);
const CHAVE = 'mural-academico-comunicados-v1';
const exemplos = [
  { id: 1, titulo: 'Boas-vindas ao Mural Acadêmico', categoria: 'Comunicado', descricao: 'Acompanhe neste espaço as novidades da comunidade acadêmica.', data: '21/10/2026' },
  { id: 2, titulo: 'Semana de Tecnologia', categoria: 'Evento', descricao: 'Consulte os canais institucionais para acompanhar a programação de eventos.', data: '21/10/2026' }
];
function carregar() {
  try { const salvo = JSON.parse(localStorage.getItem(CHAVE)); return Array.isArray(salvo) ? salvo : exemplos; }
  catch { return exemplos; }
}
let comunicados = carregar();
const lista = document.querySelector('#lista');
const contador = document.querySelector('#contador');
const regiaoStatus = document.querySelector('#status');
const pesquisa = document.querySelector('#pesquisa');
const filtro = document.querySelector('#filtro');
function anunciar(mensagem) { regiaoStatus.textContent = mensagem; }
function normalizar(texto) { return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR'); }
function renderizar(anunciarResultados = false) {
  if (!lista) return;
  const termo = normalizar(pesquisa.value.trim());
  const categoria = filtro.value;
  const encontrados = comunicados.filter(c => (!categoria || c.categoria === categoria) && normalizar(`${c.titulo} ${c.descricao}`).includes(termo));
  lista.replaceChildren();
  encontrados.forEach(comunicado => { const card = document.createElement('aviso-card'); card.comunicado = comunicado; lista.append(card); });
  if (!encontrados.length) { const vazio = document.createElement('p'); vazio.className = 'vazio'; vazio.textContent = 'Nenhum comunicado encontrado.'; lista.append(vazio); }
  const quantidade = encontrados.length;
  const mensagem = quantidade === 0 ? 'Nenhum comunicado encontrado.' : `${quantidade} ${quantidade === 1 ? 'comunicado encontrado' : 'comunicados encontrados'}.`;
  contador.textContent = mensagem;
  // Acessibilidade: a região aria-live anuncia mudanças nos resultados.
  if (anunciarResultados) anunciar(mensagem);
}
// Pequeno atraso evita anúncios a cada tecla em digitação rápida.
let atrasoPesquisa;
pesquisa?.addEventListener('input', () => {
  clearTimeout(atrasoPesquisa);
  renderizar();
  atrasoPesquisa = setTimeout(() => renderizar(true), 350);
});
filtro?.addEventListener('change', () => {
  clearTimeout(atrasoPesquisa);
  renderizar(true);
});
document.querySelector('#limpar')?.addEventListener('click', () => {
  clearTimeout(atrasoPesquisa); pesquisa.value = ''; filtro.value = ''; renderizar(true); pesquisa.focus();
});
const confirmacao = document.querySelector('#confirmacao');
const botaoNotificar = document.querySelector('#notificar');
const estadoNotificacao = document.querySelector('#estado-notificacao');
function atualizarNotificacao() {
  if (!botaoNotificar) return;
  if (!window.isSecureContext || !('Notification' in window)) { botaoNotificar.disabled = true; estadoNotificacao.textContent = 'Notificações indisponíveis neste ambiente. Use HTTPS ou localhost em navegador compatível.'; return; }
  botaoNotificar.disabled = Notification.permission !== 'default';
  estadoNotificacao.textContent = Notification.permission === 'granted' ? 'Notificações autorizadas.' : Notification.permission === 'denied' ? 'Notificações bloqueadas. Altere a permissão nas configurações do navegador.' : 'Notificações opcionais para novos comunicados neste dispositivo.';
}
botaoNotificar?.addEventListener('click', async () => {
  try { await Notification.requestPermission(); atualizarNotificacao(); anunciar(estadoNotificacao.textContent); } catch { anunciar('Não foi possível solicitar a permissão.'); }
});
function notificar(titulo) {
  if ('Notification' in window && Notification.permission === 'granted') {
    try { new Notification('Mural Acadêmico', { body: titulo }); } catch { /* A confirmação na página continua disponível. */ }
  }
}
atualizarNotificacao();
document.querySelector('#formulario')?.addEventListener('submit', evento => {
  evento.preventDefault();
  const titulo = document.querySelector('#titulo').value.trim();
  const categoria = document.querySelector('#categoria').value;
  const descricao = document.querySelector('#descricao').value.trim();
  if (!titulo || !categoria || !descricao) { confirmacao.textContent = 'Preencha todos os campos.'; return; }
  const novo = { id: Date.now(), titulo, categoria, descricao, data: new Date().toLocaleDateString('pt-BR') };
  const atualizados = [novo, ...carregar()];
  try { localStorage.setItem(CHAVE, JSON.stringify(atualizados)); }
  catch { confirmacao.textContent = 'Não foi possível salvar o comunicado. Verifique o armazenamento e tente novamente.'; return; }
  comunicados = atualizados;
  evento.target.reset(); if (pesquisa) pesquisa.value = ''; if (filtro) filtro.value = '';
  clearTimeout(atrasoPesquisa);
  renderizar(); confirmacao.textContent = 'Comunicado publicado com sucesso!'; notificar(titulo);
});
renderizar();

// Sincroniza alterações entre abas da mesma origem e navegador.
window.addEventListener('storage', evento => { if (evento.key === CHAVE || evento.key === null) { comunicados = carregar(); renderizar(true); } });
