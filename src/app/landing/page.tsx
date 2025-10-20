import Image from "next/image";
import heroBackground from "@/assets/hero-bg.avif";
import { Suspense } from "react";
import Navbar from "@/components/sections/navbar";
import Logos from "@/components/sections/logos";
import FooterSection from "@/components/sections/footer";
import CTA from "@/components/sections/cta";
import HeroChatBox from "@/components/sections/hero/hero-chat-box";

export const metadata = {
  title: "Zen - Your AI Companion",
  description:
    "Experience intelligent conversations with AI that provides Quranic insights and spiritual guidance.",
};

export default function LandingPage() {
  return (
    <>
      <div className="relative min-h-screen overflow-hidden">
        <Image
          src={heroBackground}
          alt="Beautiful landscape with autumn tree and mountains"
          fill
          className="object-cover will-change-transform"
          priority
          quality={75}
          placeholder="blur"
          sizes="100vw"
          loading="eager"
          style={{
            transform: "translateZ(0)",
          }}
        />
        <div className="absolute inset-0 z-10 h-[90%] bg-gradient-to-b from-white/80 to-white/0"></div>
        <div className="relative z-10 flex min-h-screen flex-col font-sans">
          <Suspense fallback={<div className="h-20 w-full" />}>
            <Navbar
              name="Zen"
              mobileLinks={[{ text: "Go to Chats", href: "/chat" }]}
            />
          </Suspense>

          <main className="mt-[10vh] flex flex-col items-center px-4">
            <div className="mx-auto w-full max-w-4xl text-center">
              <h1 className="mb-6 font-serif text-xl font-bold text-balance text-black md:text-2xl lg:text-6xl">
                Your serene AI companion for{" "}
                <span className="italic">profound conversations</span>
                <br />
                and powerful spiritual guidance
              </h1>

              <p className="sm:text-md mx-auto mb-12 max-w-2xl text-sm font-medium text-pretty text-black/80 sm:m-16 md:m-20 md:text-xl">
                Engage in tranquil AI conversations that deeply understand your
                context, provide profound Quranic insights, and empower clarity
                in life&apos;s important questions.
              </p>
            </div>

            <HeroChatBox />
          </main>
        </div>
      </div>
      <Logos />
      <CTA />
      <FooterSection />
    </>
  );
}
