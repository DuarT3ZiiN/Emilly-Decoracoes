# Emilly Decorações

Site institucional e portfólio da **Emilly Decorações**, empresa de cortinas e persianas sob medida (inclusive automatizadas) que atende Brasília e entorno.

O site apresenta os serviços, mostra os trabalhos e leva o visitante a pedir um orçamento pelo WhatsApp. É uma página única e estática, feita com HTML, CSS e JavaScript puros, sem framework, sem etapa de build e sem back-end.

## Sumário

- [O que foi desenvolvido](#o-que-foi-desenvolvido)
- [Tecnologias](#tecnologias)
- [Arquitetura](#arquitetura)
- [Estrutura de pastas](#estrutura-de-pastas)

## O que foi desenvolvido

### Seções da página

| Seção | Âncora | Conteúdo |
| --- | --- | --- |
| Cabeçalho | – | Logo, menu de navegação e botão "Pedir orçamento". Fica fixo no topo em telas maiores |
| Apresentação | `#inicio` | Chamada principal, botão do WhatsApp e atalho para os trabalhos |
| O que fazemos | `#servicos` | Cortinas e persianas, com os tipos de cada uma e destaque para as automatizadas |
| Nossos trabalhos | `#trabalhos` | Portfólio com filtros |
| Como funciona | `#como-funciona` | As quatro etapas: contato, medição, confecção e instalação |
| Orçamento | `#orcamento` | Formulário que monta a mensagem do WhatsApp |
| Dúvidas frequentes | `#duvidas` | Seis perguntas em formato de acordeão |
| Rodapé | – | Região atendida, Instagram e telefone |

### Funcionalidades

- **Orçamento pelo WhatsApp:** o formulário confere se nome e endereço foram preenchidos, monta a mensagem com as respostas e abre a conversa pronta para enviar.
- **Produto já selecionado:** os botões "Orçamento de cortina" e "Orçamento de persiana" levam ao formulário com o produto escolhido.
- **Filtro combinado do portfólio:** o visitante filtra por tipo (cortina ou persiana) e por cômodo ao mesmo tempo. Se nada corresponder, aparece um aviso.
- **Perguntas em acordeão:** abrir uma resposta fecha a anterior.
- **Botão flutuante do WhatsApp:** aparece em telas de até 720 px.
- **Layout responsivo:** os blocos se reorganizam conforme a largura da tela.

## Tecnologias

| Tecnologia | Uso no projeto |
| --- | --- |
| HTML5 | Estrutura e conteúdo, com tags semânticas |
| CSS3 | Variáveis, Flexbox, Grid, `clamp()` e media queries |
| JavaScript | Filtros, acordeão, validação e integração com o WhatsApp |
| SVG embutido no HTML | Ícones, sem biblioteca externa |
| Google Fonts | Fonte Plus Jakarta Sans |
| Link `wa.me` | Abertura da conversa no WhatsApp, sem API nem chave de acesso |

## Arquitetura

O projeto é um **site estático de página única**, com as responsabilidades separadas em três camadas. Tudo roda no navegador do visitante.

```mermaid
flowchart TD
    V[Visitante] --> H[index.html<br/>estrutura e conteúdo]
    H --> C[style.css<br/>aparência e responsividade]
    H --> J[script.js<br/>interações]
    J --> F[Filtro do portfólio]
    J --> Q[Acordeão de dúvidas]
    J --> O[Formulário de orçamento]
    O --> W[Link wa.me<br/>com a mensagem pronta]
    W --> Z[WhatsApp da empresa]
```

### Estrutura: `index.html`

Contém todo o conteúdo, dividido em `header`, `main` com uma `section` por assunto, e `footer`. O menu navega por âncoras dentro da própria página.

O HTML também guarda os dados que o JavaScript usa, em atributos `data-*`. Um trabalho do portfólio, por exemplo, informa seu tipo e cômodo em `data-tipo` e `data-categoria`. Assim, é possível adicionar trabalhos sem mexer no JavaScript.

### Aparência: `style.css`

- **Variáveis centralizadas:** quase todas as cores, além dos arredondamentos e da largura máxima, ficam em `:root`.
- **Classes no estilo BEM:** `bloco__elemento` e `bloco--variação`, como `card__info` e `btn--rosa`.
- **Componentes reutilizáveis:** botões, cartões, campos e etiquetas têm estilos próprios, combinados nas seções.
- **Responsividade:** Grid e Flexbox adaptam a maior parte do layout, e um ponto de quebra em 720 px faz os ajustes para celular.

### Comportamento: `script.js`

| Bloco | Responsabilidade |
| --- | --- |
| Configuração | Número do WhatsApp e mensagem padrão, no início do arquivo |
| `linkWhatsApp()` | Gera o link com a mensagem codificada; é usada pelos botões e pelo formulário |
| Filtro | Guarda a escolha de tipo e cômodo e mostra só os cartões que atendem aos dois |
| Botões de produto | Preenchem o produto no formulário |
| Acordeão | Abre uma pergunta e fecha as demais |
| Formulário | Valida, monta a mensagem e abre o WhatsApp |

### Fluxo do orçamento

1. O visitante preenche nome, endereço, produto, cômodo e número de janelas ou portas.
2. O JavaScript confere os campos obrigatórios. Se faltar algum, mostra o erro e leva o cursor até ele.
3. A mensagem é montada e o WhatsApp abre em uma nova aba.
4. O visitante revisa e envia a mensagem.

O site não tem banco de dados e não armazena as respostas do formulário. Elas seguem apenas no link que abre o WhatsApp.

### Acessibilidade

- Filtros e perguntas são botões que informam seu estado com `aria-pressed` e `aria-expanded`.
- Os campos têm rótulos, e o erro do formulário usa `role="alert"`.
- Ícones decorativos ficam ocultos para leitores de tela.
- As animações são reduzidas para quem ativa essa preferência no sistema (`prefers-reduced-motion`).

## Estrutura de pastas

```text
Emilly-Decoracoes/
├── README.md
└── Emilly_Decorações/
    ├── index.html              # Estrutura e conteúdo
    ├── style.css               # Estilos
    ├── script.js               # Interações
    ├── img/
    │   ├── logo-emilly.png
    │   ├── favicon-32.png
    │   ├── favicon-512.png
    │   ├── favicon.ico
    │   └── apple-touch-icon.png
```

## Pendências

- [ ] Substituir os espaços reservados por fotos reais: 2 na apresentação e 8 no portfólio.

## Autor

Desenvolvido por **Cleber Duarte** ([@DuarT3ZiiN](https://github.com/DuarT3ZiiN)).
