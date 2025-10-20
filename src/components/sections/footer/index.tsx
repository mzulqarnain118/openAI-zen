import { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Footer, FooterBottom } from "@/components/ui/footer";
import Link from "next/link";

interface FooterLink {
  text: string;
  href: string;
}

interface FooterColumnProps {
  title: string;
  links: FooterLink[];
}

interface FooterProps {
  logo?: ReactNode;
  name?: string;
  columns?: FooterColumnProps[];
  copyright?: string;
  policies?: FooterLink[];
  showModeToggle?: boolean;
  className?: string;
}

export default function FooterSection({
  name = "Zen",
  copyright = "© 2025 Zen. All rights reserved.",
  className,
}: FooterProps) {
  return (
    <footer className={cn("bg-background w-full px-4", className)}>
      <div className="max-w-container mx-auto">
        <Footer>
          <FooterBottom>
            <div>{copyright}</div>
            <div className="flex items-center gap-4">
              <span>
                Build with 💚 by{" "}
                <Link
                  href="https://fuadnafiz98.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground/70 underline transition-colors"
                >
                  Md Muhtasim Fuad
                </Link>
              </span>
            </div>
          </FooterBottom>
        </Footer>
      </div>
    </footer>
  );
}
