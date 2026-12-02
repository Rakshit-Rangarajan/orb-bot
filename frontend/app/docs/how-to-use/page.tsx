import Link from 'next/link'

export default function IntegrationGuide() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 px-6 py-16">
      <Link className="underline" href="/">Orb customizer</Link>
      <header>
        <h1 className="text-4xl font-semibold">Integrate the Orb widget</h1>
        <p className="mt-3">Try the embed, then choose how your site supplies replies.</p>
      </header>
      <section>
        <h2 className="text-2xl font-semibold">Try the sample site</h2>
        <p className="mt-2">Northstar Books uses the standalone script with a small set of browser-local replies.</p>
        <a className="mt-3 inline-block underline" href="/example/index.html">Open the sample site</a>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Embed on your site</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6">
          <li>Choose the bot name, greeting, and launcher color in the customizer.</li>
          <li>Copy the Script code and use the widget URL on your deployed HTTPS site.</li>
          <li>Open the launcher and send a message. The default chat provider is Puter.js and its user usage limits apply.</li>
        </ol>
      </section>
      <section>
        <h2 className="text-2xl font-semibold">Optional knowledge retrieval</h2>
        <p className="mt-2">Test Pinecone retrieval with a dedicated public sample index and Ollama embeddings on the Orb server. Keep credentials in server configuration and keep the widget and API on the same origin for initial verification.</p>
      </section>
    </main>
  )
}
