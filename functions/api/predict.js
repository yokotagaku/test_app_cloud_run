export async function onRequestPost(context) {
  const API_BASE = context.env.CLOUD_RUN_URL; // 例: https://fastapi-min-....run.app
  const TOKEN = context.env.API_TOKEN;

  if (!API_BASE) return new Response("CLOUD_RUN_URL is not set", { status: 500 });
  if (!TOKEN) return new Response("API_TOKEN is not set", { status: 500 });

  const req = context.request;

  // ブラウザから来た multipart/form-data をそのまま取り出す
  const form = await req.formData();
  const file = form.get("file");

  if (!file) {
    return new Response("No file uploaded", { status: 400 });
  }

  // Cloud Run の /predict_csv にそのまま転送
  const upstream = await fetch(`${API_BASE}/predict_csv`, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${TOKEN}`,
    },
    body: form, // そのまま転送
  });

  // Cloud Run が返したCSVをそのまま返す
  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      "Content-Type": upstream.headers.get("content-type") || "text/csv",
      "Content-Disposition": upstream.headers.get("content-disposition") || 'attachment; filename="predictions.csv"',
    },
  });
}
