# Sparkbound-Webpage

Página de apresentação e download de **Crystal World: Sparkbound**. HTML, CSS e JavaScript simples, sem passo de build: basta servir a pasta.

## Ver no computador

```
npx serve .
```

## Publicar uma versão nova do jogo

1. Criar a Release com o instalador e o `.sha256` que o `tools/empacotar.sh` do jogo deixa em `build/instalador`:

   ```
   gh release create vX.Y.Z Sparkbound-Setup-X.Y.Z.exe Sparkbound-Setup-X.Y.Z.exe.sha256 --title "Sparkbound X.Y.Z"
   ```
2. Atualizar o `versao.js`: número, nome do arquivo, tamanho, SHA-256 e link. Nada mais na página muda.

Por esta ordem, para o botão nunca apontar para um arquivo que ainda não existe. O instalador não entra no Git: passa dos 100 MB que o GitHub aceita por arquivo.

## O que está em cada pasta

| Pasta | Conteúdo |
|---|---|
| `midia` | Vídeo de abertura em dois tamanhos (celular e Full HD), trailer e ícone |
| `historia` | Imagens da seção História |
| `mundos` | Imagens dos oito mundos e do Vale |
| `sparks` | Ícones das Sparks |

O vídeo de abertura foi renderizado a partir da cinemática do jogo, nos planos `v6`, `v7` e `va`, em 16:9 e sem as barras de cinema.
