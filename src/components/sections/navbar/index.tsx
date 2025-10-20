"use client";

import { Menu, Loader2 } from "lucide-react";
import { ReactNode, useState } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { UserHeader } from "@/components/auth/user-header";
import {
  Authenticated,
  AuthLoading,
  Unauthenticated,
  useQuery,
} from "convex/react";
import { api } from "@/../convex/_generated/api";
import { authClient } from "@/lib/auth-client";
import { Loader } from "@/components/ai-elements/loader";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface NavbarLink {
  text: string;
  href: string;
  variant?:
    | "default"
    | "secondary"
    | "destructive"
    | "outline"
    | "ghost"
    | "link";
  icon?: ReactNode;
  iconRight?: ReactNode;
  isButton?: boolean;
}

interface NavbarProps {
  logo?: ReactNode;
  name?: string;
  homeUrl?: string;
  mobileLinks?: NavbarLink[];
  className?: string;
  glassmorphic?: boolean;
}

function MobileSignIn() {
  const [signInLoading, setSignInLoading] = useState(false);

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
        onError: () => {
          setSignInLoading(false);
        },
      }
    );
  };

  return (
    <Button
      variant="default"
      className="w-full"
      onClick={handleGoogleSignIn}
      disabled={signInLoading}
    >
      {signInLoading ? (
        <>
          <Loader2 size={16} className="mr-2 animate-spin" />
          Signing in...
        </>
      ) : (
        "Sign In"
      )}
    </Button>
  );
}

function MobileUserSection() {
  const currentUser = useQuery(api.auth.getCurrentUser);
  const [signOutLoading, setSignOutLoading] = useState(false);

  const handleSignOut = async () => {
    setSignOutLoading(true);
    try {
      await authClient.signOut();
    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      setSignOutLoading(false);
    }
  };

  return (
    <>
      <AuthLoading>
        <div className="flex items-center justify-center py-2">
          <Loader />
        </div>
      </AuthLoading>
      <Unauthenticated>
        <MobileSignIn />
      </Unauthenticated>
      <Authenticated>
        {currentUser && (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 rounded-lg">
                <AvatarImage
                  src={currentUser?.image || undefined}
                  alt={currentUser.name}
                />
                <AvatarFallback className="rounded-lg">
                  {currentUser.name?.charAt(0).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-black">
                  {currentUser.name || "User"}
                </p>
                <p className="truncate text-sm text-black/60">
                  {currentUser.email}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={handleSignOut}
              disabled={signOutLoading}
            >
              {signOutLoading ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" />
                  Signing out...
                </>
              ) : (
                "Sign Out"
              )}
            </Button>
          </div>
        )}
      </Authenticated>
    </>
  );
}

export default function Navbar({
  name = "Zen",
  homeUrl = "/",
  mobileLinks = [],
  className,
}: NavbarProps) {
  return (
    <header className={cn("p-4 font-sans", className)}>
      <div className="mx-auto max-w-6xl">
        <div className="rounded-xl border border-white/20 bg-white/10 shadow-md backdrop-blur-md">
          <div className="m-1 flex items-center justify-between px-7 py-3">
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-black">{name}</span>
            </div>
            <nav className="hidden items-center space-x-6 md:flex">
              {mobileLinks.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="text-sm font-medium text-black/70 transition-colors hover:text-black"
                >
                  {link.text}
                </Link>
              ))}
              <UserHeader />
            </nav>

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 text-black/70 hover:text-black md:hidden"
                >
                  <Menu className="size-5" />
                  <span className="sr-only">Toggle navigation menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-white/95 font-sans backdrop-blur-md"
              >
                <VisuallyHidden>
                  <SheetTitle>Navigation Menu</SheetTitle>
                </VisuallyHidden>
                <div className="m-8 flex h-full flex-col">
                  <Link
                    href={homeUrl}
                    className="flex items-center gap-2 text-xl font-bold text-black"
                  >
                    <span>{name}</span>
                  </Link>

                  <nav className="mt-8 flex flex-col gap-4">
                    {mobileLinks.map((link, index) => (
                      <Link
                        key={index}
                        href={link.href}
                        className="text-lg font-medium text-black/80 transition-colors hover:text-black"
                      >
                        {link.text}
                      </Link>
                    ))}
                  </nav>

                  <div className="mt-auto border-t border-black/10 pt-6">
                    <MobileUserSection />
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
