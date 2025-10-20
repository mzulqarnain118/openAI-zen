import { ReactNode } from "react";

import Logo from "@/components/ui/logo";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";

import { ReactLight } from "@/components/ui/svgs/reactLight";
import { ShadcnUi } from "@/components/ui/svgs/shadcnUi";
import { Tailwindcss } from "@/components/ui/svgs/tailwindcss";
import { Convex } from "@/components/ui/svgs/convex";
import { ModelContextProtocolLight } from "@/components/ui/svgs/modelContextProtocolLight";
import { NextjsLogoLight } from "@/components/ui/svgs/nextjsLogoLight";

interface LogosProps {
  title?: string;
  badge?: ReactNode | false;
  logos?: ReactNode[] | false;
  className?: string;
}

export default function Logos({
  title = "Built with industry-standard tools and best practices",
  badge = (
    <Badge
      variant="outline"
      className="border-brand/30 text-primary border-2 text-sm"
    >
      Last updated: 06-10-2025
    </Badge>
  ),
  logos = [
    <Logo
      key="Next.js"
      image={NextjsLogoLight}
      name="Next.js"
      badge="Featured"
    />,
    <Logo
      key="MCP"
      image={ModelContextProtocolLight}
      name="MCP"
      badge="Featured"
    />,
    <Logo key="convex" image={Convex} name="Convex" />,
    <Logo key="react" image={ReactLight} name="React" version="19.1.0" />,
    <Logo key="shadcn" image={ShadcnUi} name="Shadcn/ui" />,
    <Logo key="tailwind" image={Tailwindcss} name="Tailwind" />,
  ],
  className,
}: LogosProps) {
  return (
    <Section className={className} id="tools">
      <div className="max-w-container mx-auto flex flex-col items-center gap-8 text-center">
        <div className="flex flex-col items-center gap-6">
          {badge !== false && badge}
          <h2 className="text-md font-semibold sm:text-2xl">{title}</h2>
        </div>
        {logos !== false && logos.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-8">
            {logos}
          </div>
        )}
      </div>
    </Section>
  );
}
