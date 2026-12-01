# Roteiro de apresentação — 12 minutos

1. Problema e objetivo (2 min): informações acadêmicas dispersas; proposta de centralização em um mural.
2. Arquitetura (3 min): HTML/CSS/JS, Web Component aviso-card, localStorage, Notifications API e evento storage.
3. Demonstração (4 min): pesquisa, filtro, limpeza, cadastro fictício, persistência, navegação por teclado e notificação autorizada.
4. Acessibilidade e evidências (2 min): mostrar relatórios reais após testes, foco, aria-live e semântica.
5. Conclusão (1 min): protótipo funcional local; evolução futura com autenticação e banco compartilhado.

Sugestão para três integrantes: primeiro itens 1 e 2, segundo item 3, terceiro itens 4 e 5. Todos devem conhecer o código.

## Perguntas possíveis
- O que é Web Component? Elemento HTML personalizado reutilizável, registrado via customElements.define.
- Usa Shadow DOM? Não. O componente usa DOM comum e estilos compartilhados.
- Qual API complementa o eixo 3? Notifications API, condicionada à permissão e ao ambiente seguro.
- O que faz aria-live? Permite anunciar alterações dinâmicas ao leitor de tela sem mover o foco.
- Onde ficam os dados? localStorage da origem no navegador; não é banco remoto.
- Como ocorre atualização entre abas? Evento storage quando outra aba altera a chave.
- Por que JavaScript puro? Reduz dependências e simplifica execução e hospedagem.
- O Lighthouse garante acessibilidade? Não; complementa testes manuais e com leitor de tela.
- Qual a evolução futura? Backend, autenticação, controle de publicação e persistência compartilhada.
