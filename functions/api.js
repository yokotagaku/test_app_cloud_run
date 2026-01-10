export async function onRequest(context) {
  const API_BASE = context.env.CLOUD_RUN_URL; // 例: https://xxxxx.run.app
  const API_TOKEN = context.env.API_TOKEN;

  if (!API_BASE) {
    return new Response("CLOUD_RUN_URL is not set", { status: 500 });
  }
  if (!API_TOKEN) {
    return new Response("API_TOKEN is not set", { status: 500 });
  }

  // とりあえず Cloud Run の /health を叩く（動作確認用途にちょうど良い）
  const res = await fetch(`${API_BASE}/health`, {
    headers: {
      "Authorization": `Bearer ${API_TOKEN}`,
    },
  });

  const data = await res.text();

  return new Response(data, {
    status: res.status,
    headers: { "Content-Type": "application/json" },
  });
}
