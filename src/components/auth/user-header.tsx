"use client";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Authenticated,
  AuthLoading,
  Unauthenticated,
  useQuery,
} from "convex/react";
import { api } from "@/../convex/_generated/api";
import { authClient } from "@/lib/auth-client";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Loader } from "../ai-elements/loader";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

function SignIn() {
  const [signInLoading, setSignInLoading] = useState(false);

  useEffect(() => {
    const triggerOneTap = async () => {
      await authClient.oneTap();
    };
    triggerOneTap();
  }, []);

  const handleGoogleSignIn = async () => {
    await authClient.signIn.social(
      {
        provider: "google",
      },
      {
        onRequest: () => {
          setSignInLoading(true);
        },
        onSuccess: () => {
          setSignInLoading(false);
        },
        onError: ctx => {
          setSignInLoading(false);
        },
      }
    );
  };

  return (
    <Button
      variant={"link"}
      className="h-8 text-black hover:cursor-pointer hover:bg-white/30 hover:text-black"
      onClick={handleGoogleSignIn}
      disabled={signInLoading}
    >
      {signInLoading ? (
        <>
          <Loader2 size={14} className="mr-2 animate-spin" />
          Signing in...
        </>
      ) : (
        "Sign In"
      )}
    </Button>
  );
}

export function UserHeader() {
  const currentUser = useQuery(api.auth.getCurrentUser);
  const [signOutLoading, setSignOutLoading] = useState(false);

  const handleSignOut = async () => {
    setSignOutLoading(true);
    try {
      await authClient.signOut();
    } catch (error) {
    } finally {
      setSignOutLoading(false);
    }
  };

  return (
    <>
      <AuthLoading>
        <Loader />
      </AuthLoading>
      <Unauthenticated>
        <SignIn />
      </Unauthenticated>
      <Authenticated>
        {currentUser && (
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                className="h-8 w-8 rounded-full p-0 hover:cursor-pointer"
              >
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage
                    src={currentUser?.image || undefined}
                    alt={currentUser.name}
                  />
                  <AvatarFallback className="rounded-lg">
                    {currentUser.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64" align="end">
              <div className="space-y-4">
                <div className="space-y-2">
                  <h4 className="leading-none font-medium">
                    {currentUser.name || "User"}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {currentUser.email}
                  </p>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleSignOut}
                  disabled={signOutLoading}
                >
                  {signOutLoading ? (
                    <>
                      <Loader2 size={14} className="mr-2 animate-spin" />
                      Signing out...
                    </>
                  ) : (
                    "Sign Out"
                  )}
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </Authenticated>
    </>
  );
}
