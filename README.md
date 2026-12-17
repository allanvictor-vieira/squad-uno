# Squad Uno

Jogo de cartas do Squad 1: descarte por área (cor) e número, com as pessoas da equipe nas cartas.

- Jogar sozinho contra bots, várias pessoas no mesmo aparelho, ou **online**: alguém cria a sala e manda o link (`?sala=CODIGO`); o resto entra pelo navegador, sem cadastro.
- O online passa por um (retransmissor público MQTT via mqtt.js, MIT, em `vendor/`; não depende de conexão direta). Quem cria a sala roda a partida; se alguém cair, um bot assume.
- Código-fonte de trabalho: `07_Jogo de cartas/web/squad-um-prototipo.html` (aqui ele vira `index.html`).
