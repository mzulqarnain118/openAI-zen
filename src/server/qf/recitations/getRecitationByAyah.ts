import { getAccessToken } from "../auth";

export interface AudioFile {
  verse_key: string;
  url: string;
  duration?: number;
  segments?: number[][];
  format?: string;
}

export interface AyahRecitation {
  ayah_key: string;
  ayah_number: number;
  surah_number: number;
  audio_files: AudioFile[];
}

export interface GetRecitationOptions {
  recitationId?: number;
  timeout?: number;
}

export async function getRecitationByAyah(
  ayahKey: string,
  options: GetRecitationOptions = {}
): Promise<AyahRecitation> {
  const accessToken = await getAccessToken();
  if (!accessToken) throw new Error("No access token");

  const baseUrl = process.env.QF_API_URL;
  if (!baseUrl) throw new Error("QF_API_URL not set");

  const {
    recitationId = 2,
    timeout = 10000, // 10 seconds default
  } = options;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(
      `${baseUrl}/recitations/${recitationId}/by_ayah/${ayahKey}`,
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
    return data;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error(`Request timed out after ${timeout}ms`);
    }
    throw error;
  }
}
