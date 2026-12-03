# Mural Acadêmico — UNI-CET

Projeto de Acessibilidade e UX Inclusiva (Unidade 5). Centraliza avisos, eventos, atividades, prazos e oportunidades para a comunidade acadêmica.

Equipe: Ludiara Rodrigues Lima; Luiz Eduardo Lopes Soares; Luiz Gustavo Batista Vaz.

## Execução
Abra `index.html` via Live Server ou acesse https://ludiara21.github.io/Mural-Academico/ após publicar os arquivos na raiz da branch main. HTML5, CSS3 e JavaScript nativos, sem dependências. GitHub Pages substitui o Netlify previsto inicialmente pela integração com o repositório. O localStorage não é backend: dados ficam no mesmo navegador e origem. Notificações dependem de HTTPS, suporte e permissão.

## Telas e acessibilidade

### 1. Mural — `index.html`
- Idioma pt-BR, título descritivo, header, nav, main, section, article e footer; um h1 e h2 nos cartões reutilizáveis.
- Menu com aria-current, link de salto para main e foco visível; links, botões e campos nativos operáveis por teclado.
- Pesquisa e filtro com labels associados por for/id; botão de limpar filtros devolve foco à pesquisa.
- Contagem e ausência de resultados em região role=status, aria-live=polite e aria-atomic=true; anúncios de pesquisa com pequeno atraso.
- Notificações opcionais com estado textual e anúncio de mudança de permissão.
- Layout responsivo, fontes relativas nos componentes e cores de alto contraste planejado; sem imagens informativas ou ícones decorativos.

### 2. Gerenciamento — `gerenciamento.html`
- Idioma pt-BR, título distinto, um h1, header, nav, main, section e footer.
- Menu com aria-current, link de salto, foco visível, formulário e botão nativos.
- Labels explícitos para título, categoria e descrição; campos required, limites de caracteres e instrução textual de obrigatoriedade.
- Validação de campos vazios e mensagens de falha de armazenamento ou sucesso em role=status, aria-live=polite e aria-atomic=true.
- Link de retorno ao mural; layout responsivo e estilos compartilhados; sem imagens informativas.

## Validação da versão de duas páginas
Executar Lighthouse Accessibility e axe DevTools em cada página publicada; registrar resultados reais. Testar Tab, Shift+Tab, Enter, Espaço, Esc quando aplicável, link de salto, leitor de tela, zoom 200%, contraste e publicação seguida de consulta no mural. Não há menus expansíveis ou modais personalizados. Resultados anteriores (98 Lighthouse desktop/mobile e zero problemas axe) pertencem à versão de uma página, não à presente versão.

## Limitações
Sem servidor, autenticação ou compartilhamento entre dispositivos. Sincronização entre abas da mesma origem pelo evento storage. Web Component aviso-card e Notifications API mantidos como recursos adicionais.
