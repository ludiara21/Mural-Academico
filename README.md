# Mural Acadêmico Interativo — UNI-CET

Protótipo de mural para centralizar comunicados, eventos, atividades, prazos e oportunidades acadêmicas.

## Execução
Abra a pasta no VS Code. Utilize Live Server se já estiver instalado, ou execute `python -m http.server 8000` na pasta (se Python estiver disponível) e abra http://localhost:8000. Também é possível abrir index.html diretamente para uma demonstração básica, mas o armazenamento e as notificações podem variar nesse modo.

## Arquitetura e decisões
- HTML5 semântico: cabeçalho, navegação, conteúdo principal, seções e artigos.
- CSS responsivo, foco visível, contraste e respeito à preferência por movimento reduzido.
- JavaScript puro: pesquisa sem distinção de acentos, filtros, cadastro e atualização da interface.
- Eixo 3: Web Component autoral `aviso-card` (Custom Elements, DOM comum) e Notifications API, com permissão explícita e alternativa de confirmação na página.
- localStorage: persistência no navegador; evento storage atualiza outras abas da mesma origem.
- Regiões aria-live para resultados e confirmação de cadastro; link para pular navegação.
- Dados inseridos são exibidos com textContent, evitando interpretação como HTML.

## Limitações
Não há servidor, autenticação ou banco compartilhado. Dados não são sincronizados entre dispositivos. Notificações dependem de HTTPS/localhost, suporte e permissão do navegador; não são push remoto. Utilize dados fictícios. Não há garantia de conformidade WCAG integral sem auditoria.

## Publicação via GitHub Pages
1. Atualize o repositório público Mural-Academico com index.html, style.css, app.js e README.md na raiz.
2. Faça commit e push para main (ou a branch principal utilizada).
3. No GitHub, Settings > Pages > Build and deployment > Deploy from a branch.
4. Escolha a branch principal e /(root), salve e aguarde a publicação.
5. Abra o endereço exibido pelo GitHub e execute o roteiro de testes.

## Evidências
Registre URL pública, data, navegador, capturas de tela e resultados reais do Lighthouse. Consulte TESTES.md. Não há métricas de produção verificadas nesta versão.
