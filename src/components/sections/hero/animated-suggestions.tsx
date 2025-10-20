"use client";

import { useEffect, useState } from "react";
import { TextEffect } from "@/components/ui/text-effect";

const suggestions = [
  "What does the Quran say about patience?",
  "Help me understand Surah Al-Fatiha",
  "How can I find peace in difficult times?",
  "Explain the concept of Tawakkul",
];

export default function AnimatedSuggestions() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % suggestions.length);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-8 items-center justify-center">
      <TextEffect
        key={currentIndex}
        per="word"
        preset="fade-in-blur"
        className="text-sm text-black/60"
        speedReveal={2}
      >
        {suggestions[currentIndex]}
      </TextEffect>
    </div>
  );
}
