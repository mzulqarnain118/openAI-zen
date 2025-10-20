import { generateObject, tool } from "ai";
import { z } from "zod";
import { searchQuranVersesSystemPrompt } from "../prompts/searchQuranVersesPrompt";

export const searchQuranVerses = tool({
  description:
    "Uses AI analysis to identify and return the most relevant Quran verse references for a given user query, formatted as an array of 'surah:ayah' strings. Returns up to 3 references by default, or up to 6 if more are explicitly requested.",
  inputSchema: z.object({
    query: z
      .string()
      .describe(
        "The user's query or topic to search for relevant Quran verses, e.g., 'patience', 'forgiveness', or 'guidance in difficult times'"
      ),
  }),
  execute: async ({ query }: { query: string }) => {
    try {
      const { object } = await generateObject({
        model: "google/gemini-2.5-flash",
        system: searchQuranVersesSystemPrompt,
        schema: z.object({
          verses: z
            .array(
              z
                .string()
                .regex(/^\d+:\d+$/, {
                  message:
                    "Each item must be in 'surah:ayah' format (e.g., '1:1')",
                })
                .describe(
                  "A Quran verse reference in the format 'surah:ayah' (e.g., '1:1' for Surah Al-Fatiha, Ayah 1)"
                )
            )
            .describe(
              "An array of Quran verse references that are relevant to the user's query, formatted as 'surah:ayah'"
            ),
        }),
        prompt: query,
      });
      return object;
    } catch (error) {
      console.error("[tool:searchQuranVerses] error=", error);
      return { verses: [] };
    }
  },
});
