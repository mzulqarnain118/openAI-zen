import {
  WandSparkles,
  BookOpen,
  MessageSquare,
  Zap,
  Brain,
  Shield,
} from "lucide-react";

interface FeatureItem {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}

const features: FeatureItem[] = [
  {
    icon: Brain,
    title: "Intelligent AI Companion",
    description:
      "Advanced AI conversations with deep context understanding and personalized responses",
  },
  {
    icon: BookOpen,
    title: "Quran Integration",
    description:
      "Search verses, get recitations, and explore Islamic knowledge with AI-powered insights",
  },
  {
    icon: MessageSquare,
    title: "Real-Time Chat",
    description:
      "Instant responses and seamless conversations with your AI companion anytime",
  },
  {
    icon: WandSparkles,
    title: "Smart Learning",
    description:
      "Adaptive conversations that help you learn and grow through meaningful dialogue",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Powered by cutting-edge AI for instant responses and real-time interactions",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description:
      "Your conversations are protected with enterprise-grade security and privacy",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      data-slot="section"
      className="bg-background text-foreground px-4 py-12 sm:py-24 md:py-32"
    >
      <div className="max-w-container mx-auto flex flex-col items-center gap-6 sm:gap-20">
        <h2 className="max-w-[560px] text-center text-3xl leading-tight font-semibold sm:text-5xl sm:leading-tight">
          Everything you need for meaningful AI companionship.
        </h2>
        <div className="grid auto-rows-fr grid-cols-1 gap-0 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                data-slot="item"
                className="text-foreground flex flex-row items-center gap-4 p-4"
              >
                <div
                  data-slot="item-icon"
                  className="glass-5 flex items-center self-center rounded-lg p-4"
                >
                  <IconComponent className="text-brand size-8 stroke-1" />
                </div>
                <div className="flex flex-col gap-2">
                  <h3
                    data-slot="item-title"
                    className="text-sm leading-none font-semibold tracking-tight sm:text-base"
                  >
                    {feature.title}
                  </h3>
                  <div
                    data-slot="item-description"
                    className="text-muted-foreground flex max-w-[240px] flex-col gap-2 text-sm text-balance"
                  >
                    {feature.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
