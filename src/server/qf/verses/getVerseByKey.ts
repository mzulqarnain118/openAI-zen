import { getAccessToken } from "../auth";

export interface VerseWord {
  id: number;
  position: number;
  text: string;
  translation: { text: string; language_name: string };
  transliteration: { text: string; language_name: string };
}

export interface Verse {
  id: number;
  verse_key: string;
  verse_number: number;
  text_uthmani: string;
  words: VerseWord[];
  translations: any[];
  chapter_id?: number;
  juz_number?: number;
  hizb_number?: number;
  v1_page?: number;
  page_number?: number;
}

export interface GetVerseOptions {
  words?: boolean;
  translations?: string;
  language?: string;
  timeout?: number;
}

export async function getVerseByKey(
  verseKey: string,
  options: GetVerseOptions = {}
): Promise<Verse> {
  const accessToken = await getAccessToken();
  if (!accessToken) throw new Error("No access token");

  const baseUrl = process.env.QF_API_URL;
  if (!baseUrl) throw new Error("QF_API_URL not set");

  const {
    words = true,
    translations = "20",
    language = "en",
    timeout = 10000, // 10 seconds default
  } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(
      `${baseUrl}/verses/by_key/${verseKey}?words=${words}&translations=${translations}&language=${language}`,
      {
        headers: {
          Accept: "application/json",
          "x-auth-token": accessToken,
          "x-client-id": process.env.QF_API_CLIENT_ID || "",
        },
        signal: controller.signal,
      }
    );

    clearTimeout(timeoutId);

    if (!response.ok) throw new Error(`API error: ${response.status}`);

    const data = await response.json();
    return data.verse;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(`Request timed out after ${timeout}ms`);
    }
    throw error;
  }
}
