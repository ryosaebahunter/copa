# CopaZap — versão refinada

Site estático para jogar uma Copa por WhatsApp, inspirado em jogos clássicos de gerenciamento de futebol.

## Como usar localmente

Abra `index.html` no navegador. Se preferir servidor local:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Como subir no GitHub Pages

Envie para o repositório os arquivos e pastas extraídos:

- `index.html`
- `css/`
- `js/`
- `data/`
- `README.md`

Não envie apenas o ZIP.

Em `Settings > Pages`, use:

- Source: Deploy from a branch
- Branch: main
- Folder: / (root)

## Módulos incluídos

1. Jogadores e Seleções
2. Gerador de Grupos
3. Gerador de Tabela
4. Abertura da Partida
5. Rolador Oficial D6
6. Gerador de Eventos
7. Jogada NPC
8. VAR como evento automático
9. Gerador de Jogadores por seleção e posição
10. Disputa de Pênaltis
11. Histórico e Súmula

## Regras centrais

- A seleção da vez é sempre quem tem o lance a favor.
- O texto mostra `VEZ DO [SELEÇÃO]` para evitar confusão.
- Falta Direta, Escanteio e Pênalti são sempre `para` a seleção da vez.
- O VAR é o evento 13 e revisa o último lance revisável da mesma partida.
- O juiz não aciona VAR manualmente.
- O histórico fica salvo no navegador via `localStorage`.
- Use Exportar/Importar JSON para transportar o campeonato entre computadores.

## Lance Especial

Quando sai Lance Especial, o sistema rola D6 para definir o tipo de lance:

1. Bicicleta
2. Voleio
3. Peixinho
4. Chute de primeira
5. Escorpião
6. Trivela

Depois, use o Rolador D6 para resolver se virou gol:

- 1–4: sem gol
- 5–6: gol especial

## Base de elencos

A base local foi reaproveitada do arquivo enviado, com seleções, técnicos, jogadores, posições, clubes e atributos secundários. Os atributos ficam guardados para versões futuras e não interferem na versão 1.0.
