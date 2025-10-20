import { createAuthClient } from "better-auth/react";
import { convexClient } from "@convex-dev/better-auth/client/plugins";
import { oneTapClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  plugins: [
    convexClient(),
    oneTapClient({
      clientId: process.env.NEXT_PUBLIC_GOOGLE_AUTH_CLIENT_ID!,
      autoSelect: false,
      cancelOnTapOutside: false,
      context: "signin",
      additionalOptions: {
        use_fedcm_for_prompt: true,
      },
      promptOptions: {
        baseDelay: 1000,
        maxAttempts: 0,
      },
    }),
  ],
});

export const signIn = async () => {
  const data = await authClient.signIn.social({
    provider: "google",
  });
};
