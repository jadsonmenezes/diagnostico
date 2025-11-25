exports.handler = async (event) => {
  try {
    const url = (event.queryStringParameters && event.queryStringParameters.url) || "";
    if (!url) {
      return { statusCode: 400, body: JSON.stringify({ ok:false, error:"Missing url param" }) };
    }
    const resp = await fetch(url, { method: "HEAD" });
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok: true, status: resp.status })
    };
  } catch (err) {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok:false, error: String(err) })
    };
  }
};
