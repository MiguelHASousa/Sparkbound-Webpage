# Sparkbound-Webpage

Página de apresentação e download de **Crystal World: Sparkbound**. HTML, CSS e JavaScript simples, sem passo de build: basta servir a pasta.

## Ver no computador

```
npx serve .
```

## Publicar uma versão nova do jogo

1. Criar a Release com os instaladores de Windows (`.exe`) e Linux (`.run`), o `.apk` do Android e os `.sha256` que o `tools/empacotar.sh` do jogo deixa em `build/instalador`:

   ```
   gh release create vX.Y.Z Sparkbound-Setup-X.Y.Z.exe Sparkbound-Setup-X.Y.Z.exe.sha256 Sparkbound-Setup-X.Y.Z.run Sparkbound-Setup-X.Y.Z.run.sha256 Sparkbound-X.Y.Z.apk Sparkbound-X.Y.Z.apk.sha256 --title "Sparkbound X.Y.Z"
   ```
2. Atualizar o `versao.js`: o número e, para cada sistema, nome do arquivo, tamanho, SHA-256 e link.
3. Rever o aviso de beta no `index.html`: diz se a versão pede um novo jogo, em cima e na seção Instalar, e outra vez em "Já tem o jogo?" de cada sistema.

Por esta ordem, para os botões nunca apontarem para um arquivo que ainda não existe. Os instaladores não entram no Git: o GitHub só aceita 100 MB por arquivo.

Se mudar também o `index.html`, o `pagina.js` ou o `estilo.css`, subir o `?v=` dos três no `index.html`: o navegador guarda-os uns dez minutos, e uma página nova com o código antigo deixa os botões mortos.

## O que está em cada pasta

| Pasta | Conteúdo |
|---|---|
| `midia` | Vídeo de abertura em dois tamanhos (celular e Full HD), trailer, vídeo de tiro e combo, vídeo do Android e ícone |
| `historia` | Imagens da seção História |
| `mundos` | Imagens dos oito mundos, da cidade, do castelo, das regiões Dark e das regiões de fora |
| `sparks` | Ícones das Sparks |

## Refazer os vídeos e as imagens

Tudo sai do repositório do jogo.

- **Trailer:** `tools/trailer/gravar.sh final` e `tools/trailer/montar.sh`, com as sementes de `tools/trailer/roteiro.txt`. Para a página, o vídeo passa a 1080p, 30 fps e cerca de 44 MB, em dois passos do `ffmpeg`.
- **Tiro e combo (`midia/combo.mp4`):** a cena `tests/Aula.tscn` do jogo, na praça da cidade, gravada com `--write-movie`. As legendas não dizem valores de dano, só comparações; os números por cima dos alvos são os do jogo. Regravar se mudarem os botões, o tempo da bandeja, a distância da transformação ou o dano da Firelight, da Rock ou do Farol de Pedra.
- **Android (`midia/android.mp4`):** `tools/filmar-android.sh`, com o jogo a correr no emulador ou num celular. O aviso de versão de teste e o "gravado em um emulador" saem quando já não forem verdade.
- **Imagens de `mundos`:** `tools/trailer/gravar.sh site quartzo:1 ...` filma as mesmas cenas sem interface e tira dez fotografias por segundo. As dos mundos são recortes de 1600x808; as três maiores da seção do Vale (`cidade`, `castelo` e `bairro`) têm 1920x1080, e as seis pequenas 1440x810.
- **Abertura e `historia`:** ramo `claude/abertura-figurino`, com `trailer/render.sh` e `trailer/monta_abertura.sh` (Blender 5.3). São os planos `v6`, `v7` e `va` da cinemática, em 16:9 e sem as barras de cinema.
