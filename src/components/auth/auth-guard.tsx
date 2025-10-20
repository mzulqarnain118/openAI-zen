"use client";

import { Unauthenticated } from "convex/react";
import { AuthRedirect } from "./auth-redirect";

export function AuthGuard() {
  return (
    <Unauthenticated>
      <AuthRedirect />
    </Unauthenticated>
  );
}
