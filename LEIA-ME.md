# RostoNoCanto v8.5 — Narre por cima do seu vídeo

Vídeo ou imagem ao fundo em tela cheia +
seu rosto ao vivo no canto (círculo, arredondado ou quadrado), para gravar
a narração e postar no TikTok.
Tudo roda no próprio celular: nenhum vídeo é enviado para servidor.

## Como usar no celular como app (recomendado)

O navegador só libera câmera/microfone em endereço **https**. Por isso o app
precisa estar hospedado uma única vez; depois de instalado, ele abre da tela
inicial como qualquer app e funciona até offline.

Opções gratuitas (sem depender de créditos):

1. **Cloudflare Pages** — dash.cloudflare.com → Workers & Pages → Create →
   Pages → Upload assets → arraste esta pasta (ou o ZIP). Gera um endereço
   `https://rostonocanto.pages.dev` (ou parecido).
2. **GitHub Pages** — crie um repositório, suba os arquivos desta pasta e
   ative Settings → Pages → Branch `main`.
3. **Netlify Drop** — app.netlify.com/drop e arraste a pasta (foi o que você
   usou; consome os créditos da conta).

Depois de abrir o endereço https no Chrome do celular:
menu ⋮ → **Instalar app** (ou toque no botão de instalar no topo do RostoNoCanto).
Ele ganha ícone na tela inicial, abre em tela cheia e o cache offline passa a
funcionar. A partir daí, não precisa mais abrir o site.

> Abrir o `index.html` direto da pasta de Downloads **não** libera a câmera
> (o Android trata arquivo local como não seguro). Por isso a hospedagem
> https uma vez é o caminho.

## Arquivos

- `index.html` — o app inteiro (interface + lógica).
- `manifest.webmanifest` + `sw.js` — instalação como app e uso offline.
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` — ícones do app.
- `logo.svg` / `logo.png` — logotipo/símbolo (vetor e imagem).

## O que mudou na v8.5

Só visual, nada de comportamento:

- **Texto da tela inicial** com diagramação nova: alinhado à esquerda,
  fonte um pouco menor, sem ficar sob os botões da direita nem sobre o
  rosto no canto.
- **Medidor do microfone no topo, à direita**, e a **lixeira** (limpar e
  recomeçar) no canto, ao lado dele. O medidor continua clicável e abre
  o ajuste de volume da voz.
- Botão do topo dos ajustes vira só **Restaurar configurações**, menor e
  sem a descrição ao lado (a confirmação continua igual).
- **Menu de ajustes um pouco mais escuro** (fundo de 50% para 60%,
  continua sem blur).
- **Sem sombra** nos textos dos botões.
- Botões da lateral direita **sem o círculo preto**: só o ícone branco e
  o rótulo; quando um está ativo (Guia ligado, áudio mutado), ele fica
  salmão.

## O que mudou na v8.4

- **Voz sem estourar**: o padrão do volume da voz (microfone) agora é
  **130%** (antes 200%) e o limitador da gravação ficou mais firme. A
  análise do vídeo postado no TikTok mostrou a voz batendo no teto em 44%
  do tempo — era o ganho alto demais, não a voz. O volume do vídeo de
  fundo **continua 100%** e o "baixar vídeo ao falar" também não mudou: a
  voz já gravada no vídeo de fundo fica no mesmo volume de antes. Como o
  TikTok normaliza o volume na reprodução, a narração continua chegando no
  mesmo volume para quem assiste, só que limpa. Quem grava longe do
  microfone pode subir o slider da voz até 300% nos ajustes.

## O que mudou na v8.3

- **Duração do vídeo gravado corrigida**: antes, um vídeo de minutos
  aparecia na galeria como **0:03** e o TikTok só reconhecia 3 segundos ao
  subir (o vídeo tocava inteiro no play, mas o cabeçalho do arquivo dizia
  outra coisa — o Chrome grava em fluxo e deixa a duração zerada/ausente
  nos metadados). Agora, ao finalizar a gravação, o app escreve a duração
  real (medida durante a gravação, descontando pausas) no cabeçalho do
  arquivo — MP4 ou WebM — sem reencodar nada e sem perda de qualidade.
  Vale para gravações novas; os vídeos já gravados continuam como estão.

## O que mudou na v8.2

- **Texto da tela inicial livre**: "Escolha um vídeo ou imagem e narre com
  seu rosto no canto" não fica mais escondido atrás dos botões laterais
  (margem do conteúdo central ajustada). Com o menu de ajustes aberto, a
  barra lateral e a barra inferior somem de trás da folha — nada fica
  cortado atrás das opções.
- **Fundo desfocado carregando direito**: a lib de segmentação agora é
  pré-carregada em segundo plano ao abrir o app (sem travar a abertura; em
  economia de dados/rede lenta, só baixa quando você ligar o efeito), com
  versão fixada, duas fontes (jsDelivr e unpkg) e retentativas automáticas.
  O cache offline também não guarda mais resposta de erro da lib. Depois da
  primeira carga, continua funcionando offline.
- **Padrão novo ao abrir**: rosto em **círculo**, com **borda branca de
  5px** ligada (arredondado e quadrado continuam nas opções). Quem já tinha
  preferência de borda salva continua com ela; **Limpar** e **Restaurar
  padrão** voltam a esse padrão.

## O que mudou na v8.1

- **Botão Restaurar padrão** no topo do menu de ajustes: volta **todas** as
  configurações ao padrão de fábrica — volumes (vídeo 100%, voz 130%),
  baixar-ao-falar, contagem 3s, espelho, qualidade 1080×1920, formato,
  posição e tamanho do rosto (canto inferior esquerdo, acima da legenda),
  borda desligada, fundo do rosto normal, fundo inteiro, som do fundo
  desmutado, microfone padrão do aparelho e anotações limpas — e apaga as
  preferências salvas no aparelho. Pede confirmação antes, **não apaga** o
  vídeo/imagem escolhido e, se estiver gravando, bloqueia com aviso.
- Publica também o complemento da v8: rosto já visível na tela inicial ao
  abrir o app e paleta da borda com cinco cores + **Outra cor**.

## O que mudou na v8

- **Saiu a opção Tela**: como o Chrome do Android não deixa um site capturar
  a tela do celular, o botão foi removido (para narrar sobre uma gravação de
  tela, grave com o gravador do aparelho e escolha o arquivo como **Vídeo**).
- **Botão Som/Mudo na barra lateral**: muta o áudio do vídeo de fundo na
  prévia e na gravação, sem mexer no volume salvo nos ajustes — desmutar
  volta ao volume anterior. Sua voz não é afetada.
- **Paleta da borda enxuta**: cinco cores predefinidas (branca, ciano,
  salmão, preta e amarela) + **Outra cor** com seletor livre.
- **Rosto já na tela inicial**: ao abrir o app, seu rosto já aparece no
  canto inferior esquerdo, antes de escolher vídeo/imagem (arrastável como
  sempre; se negar a permissão de câmera, a tela inicial funciona igual).
- **Fundo do rosto desfocado** (ajustes → Fundo do rosto: Desfocado), estilo
  Google Meet: você nítido no canto, o fundo atrás de você borrado, na
  prévia e na gravação. Na primeira vez que ligar, precisa de internet para
  baixar a lib de segmentação; depois ela fica guardada e funciona offline.
  Padrão desligado.

Publicado em https://elitonmartins-ti.github.io/rostonocanto/ (GitHub Pages).

## O que mudou na v7

- **Modo Tela no Android (correção importante)**: o Chrome do celular **não
  permite** que um site capture a tela ao vivo — isso é limitação do
  navegador, não do app (no computador, o compartilhamento direto funciona).
  Agora, ao tocar em **Tela** no celular, o app abre o passo a passo: grave
  a tela com o **gravador de tela do próprio aparelho** (painel rápido) e
  depois escolha essa gravação como vídeo de fundo para narrar com seu rosto
  no canto. Ative o Não Perturbe antes, para notificação não entrar no vídeo.
- **Medidor do microfone desde a entrada**: câmera e microfone ligam ao
  abrir o app e o medidor já mexe antes de gravar, para conferir se o
  microfone está funcionando (toque nele para ajustar o volume da voz).
- **Borda do rosto**: paleta de cores maior, seletor de **qualquer cor** e
  controle de **espessura** (slider e botões −/+), com prévia imediata.
  Cor, espessura e liga/desliga ficam salvos para a próxima vez.
- **Menu de ajustes** com 50% de transparência (continua sem blur), para
  enxergar melhor as opções sobre o vídeo.
- **Visual**: saiu o texto "Escolha um vídeo" do topo; a tela inicial agora
  diz "Escolha um vídeo, imagem ou tela e narre com seu rosto no canto";
  símbolo limpo, sem o "No" e sem a linha em L dentro dele (o selo salmão
  continua só no nome escrito), igual no topo, no centro e no ícone do app
  instalado; botão de instalar com a legenda **Instalar**.

Publicado em https://elitonmartins-ti.github.io/rostonocanto/ (GitHub Pages).

## O que mudou na v6

- **Botão Tela** (barra lateral e tela inicial): compartilha a **tela do
  celular como fundo ao vivo**, com seu rosto no canto e sua voz por cima.
  O Android pede a permissão de compartilhar a tela; depois é só gravar,
  sair do app, abrir outro app e mostrar o passo a passo.
- No modo Tela não há barra de progresso nem botão **Completar** (é ao
  vivo): grave, pause e **Salvar** quando terminar. Se parar o
  compartilhamento pelo aviso do Android no meio da gravação, o app salva
  automaticamente o que já foi gravado.
- **Aviso**: tudo que aparecer na tela entra na gravação, inclusive
  **notificações** — vale ativar o Não Perturbe antes de gravar.
- Se o compartilhamento trouxer o áudio do aparelho, ele entra mixado como
  fundo (volume do fundo e baixar-ao-falar funcionam igual ao modo vídeo).
- A tela entra sem esticar: **Fundo: inteiro** mostra a tela toda com
  barras pretas nas laterais; **Fundo: preencher** corta topo/base.
- **Wordmark novo**: fonte arredondada com personalidade — **Rosto** branco,
  selo salmão inclinado **No** e **Canto** ciano; o selo entrou também na
  logo e nos ícones.

Publicado em https://elitonmartins-ti.github.io/rostonocanto/ (GitHub Pages).

## O que mudou na v5 (RostoNoCanto)

- **Novo nome e logo**: ReactPIP vira **RostoNoCanto**.
- **Botões sem gradiente**: salmão sólido, ciano só como acento.
- **Botão Borda** na barra lateral: abre a escolha da cor da borda do rosto.
- **Menu de ajustes bem mais transparente e sem blur**: dá para ver o vídeo
  atrás e continuar selecionando as opções.
- **Escolha de microfone** nos ajustes (a escolha fica salva).
- **Compartilhar corrigido**: abre a folha de compartilhamento do Android;
  baixar vira só o plano B quando o navegador não compartilha arquivo.
- **Áudio da narração revisado**: 48 kHz, 192 kbps, sem redução de ruído nem
  ganho automático achatando a voz, limitador mais suave.

> Se o app já estava instalado com o nome antigo, abra pelo link, feche e
> abra de novo para atualizar; se o nome/ícone não trocarem, desinstale o
> atalho antigo e instale de novo pelo link.

## O que mudou na v4

- **Paleta do TikTok**: preto com ciano e rosa no lugar do amarelo (logo incluída).
- **Medidor do microfone clicável**: abre os ajustes direto no volume da voz.
- **Menu de ajustes translúcido**: dá para ver o vídeo atrás enquanto ajusta.
- **Prévia sem distorção**: o quadro fica sempre em 9:16, igual ao arquivo gravado.
- **Rosto no canto inferior esquerdo**, um pouco acima da legenda do TikTok.
- **Voz em 200% por padrão**, com limitador para não estourar o áudio.

Publicado na época em https://elitonmartins-ti.github.io/reactpip/ (endereço antigo; hoje é /rostonocanto/).

## O que mudou na v2

- **Botão Limpar** (lixeira no topo): volta para a tela inicial, desliga a
  câmera, apaga vídeo/imagem e restaura todas as configurações — sem refresh.
  Depois de gravar, "Gravar outro" faz o mesmo.
- **Logotipo e símbolo próprios** + ícone de app instalável (PWA) com offline.
- **Tela inicial** explicando o app, com botões grandes de escolher mídia.
- **Tela de resultado**: assistir à gravação, **Compartilhar** direto para
  TikTok/CapCut/WhatsApp (folha de compartilhamento do Android) ou Baixar.
- **Contagem regressiva de 3s** antes de gravar (ligável/desligável).
- **Baixar o som do vídeo enquanto você fala** (ducking automático).
- **Medidor de microfone** e cronômetro de gravação na tela.
- **Guia do TikTok**: mostra onde ficam botões e legenda (não entra no vídeo).
- **Pinça com dois dedos** para redimensionar o rosto; toque duplo volta ao
  canto inferior esquerdo; botões de canto nos Ajustes finos.
- Formas: círculo, arredondado e quadrado; borda com 5 cores.
- Fundo **inteiro** (com barras) ou **preencher** (corta as laterais).
- Gravar **do início** ou **do ponto atual** da barra.
- Botões claros: **Completar** (encerra a narração e o vídeo roda até o fim
  sem a sua voz) e **Salvar** (para na hora).
- Qualidade 720×1280 ou 1080×1920; espelho ligável/desligável.
- Anotações de narração que não aparecem no vídeo.
- Correções: permite escolher o mesmo arquivo de novo, libera a memória dos
  vídeos trocados e desliga a câmera ao limpar.
