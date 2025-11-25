exports.handler = async (event) => {
  try {
    const baseUrl = (event.queryStringParameters && event.queryStringParameters.url) || "";
    if (!baseUrl) {
      return { statusCode: 400, body: JSON.stringify({ ok:false, error:"Missing url param" }) };
    }
    const url = baseUrl.replace(/\/$/, "") + "/favicon.ico";
    const resp = await fetch(url);
    if (!resp.ok) {
      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ok:false, error:"HTTP " + resp.status })
      };
    }
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok:true })
    };
  } catch (err) {
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ok:false, error: String(err) })
    };
  }
};
