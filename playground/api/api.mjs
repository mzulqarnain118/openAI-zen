import axios from "axios";

const clientId = "c59f9c68-2d46-4fd9-9d7a-6e65fe8872cc";
const clientSecret = "hVi35E2mE9opyAytZ9KDH2V_Jq";

async function getAccessToken() {
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  try {
    const response = await axios({
      method: "post",
      url: "https://oauth2.quran.foundation/oauth2/token",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: "grant_type=client_credentials&scope=content",
    });

    return response.data.access_token;
  } catch (error) {}
}

const accessToken = await getAccessToken();

let config = {
  method: "get",
  maxBodyLength: Infinity,
  // url: 'https://apis.quran.foundation/content/api/v4/resources/translations',
  // url: "https://apis.quran.foundation/content/api/v4/resources/languages?language=en",
  // url: "https://apis.quran.foundation/content/api/v4/resources/recitations",

  // url: "https://apis.quran.foundation/content/api/v4/search?q=guilt&language=en",
  // url: "https://apis.quran.foundation/content/api/v4/recitations/2/by_ayah/43:70",
  // url: "https://apis.quran.foundation/content/api/v4/quran/verses/indopak?verse_key=43:70",
  // url: "https://apis.quran.foundation/content/api/v4/translations/203/by_ayah/43:70",

  // url: "https://apis.quran.foundation/content/api/v4/quran/translations/203?verse_key=43:70",
  // url: 'https://apis.quran.foundation/content/api/v4/verses/by_key/16:125?language=en&words=true&translations=20',
  url: "https://apis.quran.foundation/content/api/v4/recitations/2/by_ayah/16:125",

  headers: {
    Accept: "application/json",
    "x-auth-token": accessToken,
    "x-client-id": clientId,
  },
};

axios(config)
  .then(response => {})
  .catch(error => {});
