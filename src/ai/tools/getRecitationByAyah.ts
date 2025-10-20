import { tool } from "ai";
import { z } from "zod";
import { getRecitationByAyah } from "@/server/qf/recitations/getRecitationByAyah";

export const getRecitationByAyahTool = tool({
  description:
    "Retrieves audio recitation files for a specific Quran verse (ayah), including metadata such as duration, format, and audio segments. Supports different recitations by ID.",
  inputSchema: z.object({
    ayahKey: z
      .string()
      .regex(/^\d+:\d+$/, {
        message: "Ayah key must be in 'surah:ayah' format (e.g., '1:1')",
      })
      .describe(
        "The Quran verse reference in 'surah:ayah' format, e.g., '1:1' for Surah Al-Fatihah, verse 1"
      ),
    recitationId: z
      .number()
      .optional()
      .default(2)
      .describe(
        "The ID of the recitation style to retrieve (defaults to 2, which is a common recitation)"
      ),
  }),
  execute: async ({
    ayahKey,
    recitationId = 2,
  }: {
    ayahKey: string;
    recitationId?: number;
  }) => {
    try {
      const recitation = await getRecitationByAyah(ayahKey, {
        recitationId,
      });

      const firstAudioFile = recitation.audio_files?.[0];
      if (!firstAudioFile) {
        throw new Error("No audio files found for this ayah");
      }

      return {
        ayahKey: recitation.ayah_key || ayahKey,
        surah: recitation.surah_number,
        ayah: recitation.ayah_number,
        audioFiles: [
          {
            id: firstAudioFile.verse_key,
            url: `https://verses.quran.foundation/${firstAudioFile.url}`,
            duration: firstAudioFile.duration || 0,
            format: firstAudioFile.format || "mp3",
            segments: firstAudioFile.segments || [],
          },
        ],
      };
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Unknown error occurred while fetching recitation";
      throw new Error(
        `Failed to fetch recitation for ${ayahKey}: ${errorMessage}`
      );
    }
  },
});
