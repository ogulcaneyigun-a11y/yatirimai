exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'POST only' };
  const KEY = process.env.ANTHROPIC_API_KEY;
  if (!KEY) return { statusCode: 500, body: JSON.stringify({error:{message:'ANTHROPIC_API_KEY tanimli degil (Netlify env)'}}) };
  try {
    const resp = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': KEY, 'anthropic-version': '2023-06-01' },
      body: event.body
    });
    const data = await resp.text();
    return { statusCode: resp.status, headers: {'Content-Type':'application/json'}, body: data };
  } catch (e) {
    return { statusCode: 502, body: JSON.stringify({error:{message:e.message}}) };
  }
};
