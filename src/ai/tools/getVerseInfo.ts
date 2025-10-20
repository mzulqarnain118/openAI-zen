import { tool } from "ai";
import { z } from "zod";
import { getVerseByKey } from "@/server/qf/verses/getVerseByKey";

export const getVerseInfo = tool({
  description:
    "Retrieves comprehensive information about a specific Quran verse, including Arabic text, word-by-word breakdown with English translations and transliterations, and metadata such as surah number, ayah number, juz, hizb, and page numbers.",
  inputSchema: z.object({
    verseRef: z
      .string()
      .regex(/^\d+:\d+$/, {
        message: "Verse reference must be in 'surah:ayah' format (e.g., '1:1')",
      })
      .describe(
        "The Quran verse reference in 'surah:ayah' format, e.g., '1:1' for Surah Al-Fatihah, verse 1"
      ),
  }),
  execute: async ({ verseRef }: { verseRef: string }) => {
    try {
      // Call the Quran Foundation API
      const verse = await getVerseByKey(verseRef, {
        words: true,
        translations: "20", // Sahih International translation
        language: "en",
      });

      // Extract relevant information
      const words =
        verse.words?.map(word => ({
          text: word.text || "...",
          translation: word.translation?.text || "",
          transliteration: word.transliteration?.text || "",
          position: word.position,
        })) || [];

      return {
        verseReference: verse.verse_key,
        surah: verse.chapter_id || 0,
        ayah: verse.verse_number,
        words: words,
        juz: verse.juz_number,
        hizb: verse.hizb_number,
        page: verse.v1_page || verse.page_number,
        message: `Information for Quran ${verse.verse_key}`,
      };
    } catch (error) {
      throw new Error(
        `Failed to fetch verse information for ${verseRef}: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  },
});
