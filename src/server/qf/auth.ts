import { redis } from "../integrations/redis";

export async function getAccessToken() {
  const value = await redis.get("QF_API_ACCESS_TOKEN");
  if (value) return value;

  const auth = Buffer.from(
    `${process.env.QF_API_CLIENT_ID}:${process.env.QF_API_CLIENT_SECRET}`
  ).toString("base64");

  try {
    const response = await fetch(process.env.QF_API_AUTH_URL!, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: "grant_type=client_credentials&scope=content",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    await redis.set("QF_API_ACCESS_TOKEN", data.access_token, {
      EX: data.expires_in - 60,
    });

    return data.access_token;
  } catch (error) {}
}
