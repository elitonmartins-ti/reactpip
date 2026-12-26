# RostoNoCanto

Narre por cima do vídeo já editado com seu rosto no canto — sem fundo verde, sem outro editor.

PWA em HTML/CSS/JavaScript puro: escolha um vídeo ou imagem, posicione o rosto (círculo, arredondado ou quadrado), grave a narração com o áudio do fundo mixado e compartilhe direto para o TikTok.

## Uso

1. Abra o app pelo GitHub Pages e instale na tela inicial (menu do Chrome → Instalar app).
2. Escolha um vídeo ou imagem e arraste o rosto para posicionar (pinça para redimensionar). O botão **Som/Mudo** na lateral muta o áudio do fundo; nos ajustes, **Fundo do rosto: Desfocado** borra o fundo atrás de você, estilo Google Meet.
3. No topo dos ajustes, **Restaurar padrão** volta tudo à configuração de fábrica. Use o botão **Guia** para ver onde ficam os botões e a legenda do TikTok.
4. Grave; **Completar** encerra a narração e deixa o vídeo terminar sem a sua voz, **Salvar** para na hora.
5. Compartilhe ou baixe a gravação. O vídeo escolhido nunca sai do celular.

## Versões

- **v8.1** — publica o complemento da v8 (rosto já visível na tela inicial ao abrir o app e paleta da borda com cinco cores + **Outra cor**) e adiciona o botão **Restaurar padrão** no topo do menu de ajustes: volta todas as configurações ao padrão de fábrica (volumes, formato/posição/tamanho do rosto, borda, fundo desfocado, qualidade, microfone padrão etc.) e apaga as preferências salvas, sem apagar o vídeo/imagem escolhido; durante uma gravação, ele bloqueia com aviso.

- **v8** — sai a opção **Tela** (o Chrome do Android não deixa site capturar a tela do celular, então o botão não fazia sentido); entra o botão **Som/Mudo** na barra lateral, que muta o áudio do vídeo de fundo na prévia e na gravação sem mexer no volume salvo; **Fundo do rosto desfocado** nos ajustes, estilo Google Meet (segmentação de pessoa no aparelho — na primeira vez baixa a lib, depois funciona offline; padrão desligado); o rosto já aparece no canto ao abrir o app, na tela inicial, antes de escolher o vídeo/imagem; e a paleta da borda volta a cinco cores (branca, ciano, salmão, preta e amarela), mantendo o seletor **Outra cor**.
- **v7** — ajustes do teste no celular: sem o texto "Escolha um vídeo" no topo; mensagem inicial nova ("Escolha um vídeo, imagem ou tela e narre com seu rosto no canto"); símbolo limpo, sem o "No" nem a linha em L dentro dele (o selo salmão continua só no nome escrito), igual no topo, no centro e no ícone do app; botão **Instalar** com legenda; menu de ajustes com 50% de transparência (sem blur) para enxergar melhor as opções; borda do rosto com paleta maior, seletor de qualquer cor e controle de espessura (cor, espessura e liga/desliga ficam salvos); medidor do microfone funcionando desde que entra no app, antes de gravar; modo **Tela** corrigido para o Android: como o Chrome do celular não permite a um site capturar a tela ao vivo, o botão abre o passo a passo de gravar com o gravador de tela do aparelho e importar a gravação como fundo (no computador, o compartilhamento direto continua funcionando).
- **v6** — botão **Tela**: compartilha a tela do celular como fundo ao vivo (com o rosto no canto e a voz por cima), para mostrar outro app passo a passo enquanto grava; sem barra de progresso nem **Completar** (é ao vivo), parar o compartilhamento pelo Android salva o que foi gravado, e o áudio do aparelho, quando vem, entra mixado como fundo. Wordmark novo e mais criativo: fonte arredondada, **Rosto** branco + selo salmão inclinado **No** + **Canto** ciano (selo também na logo/ícones).
- **v5 (RostoNoCanto)** — o app muda de nome e logo (antes ReactPIP): rosto em círculo no canto sobre a tela do vídeo, com marca de canto em salmão. Botões sem gradiente (salmão sólido, ciano de acento); botão **Borda** na barra lateral abre a escolha da cor da borda do rosto; menu de ajustes bem mais transparente e sem blur, para ver o vídeo atrás; seletor de microfone nos ajustes (lembra a escolha); **Compartilhar** corrigido (abre a folha de compartilhamento do Android em vez de salvar em Downloads); áudio de narração revisado (48 kHz, 192 kbps, sem redução de ruído/ganho automático achatando a voz, limitador mais suave).
- **v4** — paleta do TikTok (preto, ciano `#25F4EE` e rosa `#FE2C55`) no lugar do amarelo; medidor do microfone clicável abre o ajuste de volume da voz; menu de ajustes translúcido (fundo e botões) com blur; prévia sempre em 9:16 sem esticar o vídeo; rosto nasce no canto inferior esquerdo, acima da legenda do TikTok; voz padrão em 200% com limitador para não estourar.
- **v3** — visual preto e amarelo estilo editor do TikTok: vídeo em tela cheia, botões transparentes sobre o vídeo, ajustes atrás da engrenagem, guia do TikTok na barra lateral.
- **v2** — botão limpar, logo, PWA instalável, contagem 3s, ducking automático, guia do TikTok, tela de resultado com compartilhar.
- **v1** — versão original.
