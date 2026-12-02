<div align="center">
  <img src="frontend/public/orb-mark.svg" alt="Orb's violet sparkle launcher" width="96">
  <h1>Orb</h1>
  <p><em>A floating chat widget for your website.</em></p>
  <p><a href="https://github.com/Rakshit-Rangarajan/orb-bot/releases/tag/v0.1.0-widget.1"><strong>Get the widget preview</strong></a> · <a href="#embed-orb">Embed guide</a> · <a href="#run-the-customizer">Run the customizer</a></p>
</div>

## Try the widget

Extract `orb-widget-preview.zip` and open `example/index.html`. On the fictional Northstar Books site, ask about opening hours or order collection. This uses the real widget with scripted replies in the browser. It works offline without an account.

![The Orb launcher opens over a sample bookshop page and returns an opening-hours reply](docs/media/widget.gif)

[Desktop screenshot](docs/media/widget.png) · [Mobile screenshot](docs/media/widget-mobile.png)

## Embed Orb

Put `chatbot-embed.js` on your site. Add the configuration and a script tag before the end of your page.

```html
<script>
  window.OrbConfig = {
    botName: "Northstar Books",
    greeting: "Hi! How can I help?",
    primaryColor: "#7c3aed",
    position: "bottom-right"
  }
</script>
<script defer src="./chatbot-embed.js"></script>
```

By default Orb loads the Puter.js browser SDK. Its sign-in, quotas, and user usage terms apply. To preview without services, supply a `reply(message)` handler as shown in the [sample configuration](frontend/public/example/example.js). Returned text supports a simple Markdown subset. [Puter.js chat reference](https://docs.puter.com/AI/chat/)

## Run the customizer

```sh
git clone https://github.com/Rakshit-Rangarajan/orb-bot.git
cd orb-bot/frontend
npm ci
npm run dev
```

Open `http://localhost:3000`. Style the launcher, edit the greeting, and copy a Script or React example. Open `/example/index.html` to check the widget on a clean sample page, or `/docs/how-to-use` for the integration guide. The React output uses the component from this repository.

## Where answers come from

```mermaid
flowchart LR
    Browser[Website and Orb widget] --> Local[Optional browser reply handler]
    Browser --> Puter[Puter.js chat]
    Browser --> API[Optional same-origin retrieval API]
    API --> Ollama[Ollama embeddings]
    API --> Pinecone[Pinecone sample index]
    Pinecone --> API
```

The standalone preview verifies the first path. The chat and optional retrieval integrations require their respective services. For retrieval development, use a dedicated public sample index, keep keys server-side, and serve the widget and `/api/chat` on the same origin. The Next.js API supports direct Ollama and Pinecone access or a configured FastAPI backend.

<div align="center">
  <hr>
  <p>Orb · Built by <a href="https://rakshitr.co.in">Rakshit Rangarajan</a></p>
</div>
