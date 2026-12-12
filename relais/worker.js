// Relais Encore.ai (Cloudflare Worker) : cache les clés, la page publique ne les voit jamais.
// Réglages dans Cloudflare : secret GROQ_KEY + liaison Workers AI nommée AI.
const ORIGINE = 'https://guejdoss.github.io';
const cors = {
  'Access-Control-Allow-Origin': ORIGINE,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};
const json = (o, s = 200) => new Response(JSON.stringify(o), {status: s, headers: {...cors, 'Content-Type': 'application/json'}});

export default {
  async fetch(req, env) {
    if (req.method === 'OPTIONS') return new Response(null, {headers: cors});
    const url = new URL(req.url);
    // Diagnostic sans secret : dit seulement si les réglages sont présents
    if (url.pathname === '/etat') return json({relais: 'ok', cle_groq: !!env.GROQ_KEY, liaison_ai: !!env.AI});
    if (req.headers.get('Origin') !== ORIGINE) return json({erreur: 'origine refusée'}, 403);
    try {

    // Voix vers texte : Whisper chez Groq
    if (url.pathname === '/transcrire' && req.method === 'POST') {
      const recu = await req.formData();
      const f = new FormData();
      f.append('file', recu.get('file'), 'appel.webm');
      f.append('model', 'whisper-large-v3-turbo');
      f.append('language', 'fr');
      const r = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
        method: 'POST', headers: {Authorization: 'Bearer ' + env.GROQ_KEY}, body: f
      });
      const d = await r.json();
      return json({texte: d.text || '', erreur: d.error ? d.error.message : undefined}, r.ok ? 200 : 502);
    }

    // Image de storyboard : FLUX chez Cloudflare Workers AI
    if (url.pathname === '/image' && req.method === 'POST') {
      const {prompt} = await req.json();
      const r = await env.AI.run('@cf/black-forest-labs/flux-1-schnell', {
        prompt: String(prompt || '').slice(0, 900) + ', black and white storyboard, grey 3D clay render, cinematic 16:9',
        steps: 4
      });
      return json({image: 'data:image/jpeg;base64,' + r.image});
    }

    return json({ok: true, service: 'relais Encore.ai'});
    } catch (e) {
      return json({erreur: String(e && e.message || e)}, 500);
    }
  }
};
