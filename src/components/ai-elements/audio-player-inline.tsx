"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

export const AudioPlayerInline = ({
  recitationTool,
}: {
  recitationTool: any;
}) => {
  const {
    ayahKey,
    audioFiles,
    surahName: apiSurahName,
  } = recitationTool.output;
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [themeColors, setThemeColors] = useState({
    primary: "oklch(0.5234 0.1347 144.1672)",
    primaryForeground: "oklch(1 0 0)",
    card: "oklch(0.9911 0 0)",
    muted: "oklch(0.9461 0 0)",
    mutedForeground: "oklch(0.2435 0 0)",
  });

  useEffect(() => {
    const getThemeColors = () => {
      if (typeof window === "undefined") return;

      const root = document.documentElement;
      const computedStyle = getComputedStyle(root);

      return {
        primary:
          computedStyle.getPropertyValue("--primary").trim() ||
          "oklch(0.5234 0.1347 144.1672)",
        primaryForeground:
          computedStyle.getPropertyValue("--primary-foreground").trim() ||
          "oklch(1 0 0)",
        card:
          computedStyle.getPropertyValue("--card").trim() ||
          "oklch(0.9911 0 0)",
        muted:
          computedStyle.getPropertyValue("--muted").trim() ||
          "oklch(0.9461 0 0)",
        mutedForeground:
          computedStyle.getPropertyValue("--muted-foreground").trim() ||
          "oklch(0.2435 0 0)",
      };
    };

    const colors = getThemeColors();
    if (colors) {
      setThemeColors(colors);
    }
  }, []);

  if (!audioFiles || audioFiles.length === 0) {
    return (
      <div className="border-border bg-muted w-full rounded-lg border p-3">
        <p className="text-muted-foreground text-xs">
          No audio files available for {ayahKey}
        </p>
      </div>
    );
  }

  const audioFile = audioFiles[0];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.volume = volume;
        setIsMuted(false);
      } else {
        audioRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  const formatTime = (time: number) => {
    if (!isFinite(time) || isNaN(time)) {
      return "0:00";
    }
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const getSurahInfo = (ayahKey: string) => {
    const [surahNum, ayahNum] = ayahKey.split(":").map(Number);
    return { surahNum, ayahNum, surahName: apiSurahName };
  };

  const { surahName, ayahNum } = getSurahInfo(ayahKey);

  return (
    <div className="border-border bg-card w-full rounded-lg border p-3 shadow-sm">
      {surahName && (
        <div className="mb-2 flex items-center space-x-3">
          <div className="flex-1">
            <p className="text-foreground text-sm font-medium">{surahName}</p>
            <p className="text-muted-foreground text-xs">Ayah {ayahNum}</p>
          </div>
        </div>
      )}

      <audio
        ref={audioRef}
        src={audioFile.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
        preload="none"
      />

      <div className="flex items-center space-x-2">
        <button
          onClick={togglePlay}
          className="bg-primary hover:bg-primary/90 text-primary-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause size={16} /> : <Play size={16} />}
        </button>

        <div className="text-muted-foreground min-w-[70px] font-mono text-xs tabular-nums">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>

        <div className="relative mx-2 h-2 flex-1">
          <div className="bg-muted absolute inset-0 rounded-full" />
          <div
            className="absolute top-0 left-0 h-full rounded-full transition-all duration-200"
            style={{
              width: `${(currentTime / (duration || 1)) * 100}%`,
              background: themeColors.primary,
            }}
          />
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleProgressChange}
            className="slider-progress absolute inset-0 z-10 w-full cursor-pointer appearance-none rounded-lg bg-transparent"
            aria-label="Audio progress"
          />
        </div>

        <button
          onClick={toggleMute}
          className="text-muted-foreground hover:text-foreground flex h-6 w-6 shrink-0 items-center justify-center transition-colors"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted || volume === 0 ? (
            <VolumeX size={14} />
          ) : (
            <Volume2 size={14} />
          )}
        </button>

        <div className="relative h-2 w-16 shrink-0">
          <div className="bg-muted absolute inset-0 rounded-full" />
          <div
            className="absolute top-0 left-0 h-full rounded-full transition-all duration-200"
            style={{
              width: `${((isMuted ? 0 : volume) / 1) * 100}%`,
              background: themeColors.primary,
            }}
          />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            className="slider-volume absolute inset-0 z-10 w-full cursor-pointer appearance-none rounded-lg bg-transparent"
            aria-label="Volume"
          />
        </div>
      </div>

      <style>{`
        .slider-progress::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: ${themeColors.primary};
          cursor: pointer;
          border: 2px solid ${themeColors.card};
          box-shadow: 0 2px 4px rgba(0,0,0,0.15);
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .slider-progress:hover::-webkit-slider-thumb,
        .slider-progress:active::-webkit-slider-thumb {
          opacity: 1;
        }
        .slider-progress::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: ${themeColors.primary};
          cursor: pointer;
          border: 2px solid ${themeColors.card};
          box-shadow: 0 2px 4px rgba(0,0,0,0.15);
          opacity: 0;
        }
        .slider-progress:hover::-moz-range-thumb,
        .slider-progress:active::-moz-range-thumb {
          opacity: 1;
        }
        .slider-volume::-webkit-slider-thumb {
          appearance: none;
          height: 12px;
          width: 12px;
          border-radius: 50%;
          background: ${themeColors.primary};
          cursor: pointer;
          border: 2px solid ${themeColors.card};
          box-shadow: 0 1px 2px rgba(0,0,0,0.15);
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .slider-volume:hover::-webkit-slider-thumb,
        .slider-volume:active::-webkit-slider-thumb {
          opacity: 1;
        }
        .slider-volume::-moz-range-thumb {
          height: 12px;
          width: 12px;
          border-radius: 50%;
          background: ${themeColors.primary};
          cursor: pointer;
          border: 2px solid ${themeColors.card};
          box-shadow: 0 1px 2px rgba(0,0,0,0.15);
          opacity: 0;
        }
        .slider-volume:hover::-moz-range-thumb,
        .slider-volume:active::-moz-range-thumb {
          opacity: 1;
        }
        .slider-progress::-webkit-slider-track {
          background: transparent;
          height: 8px;
        }
        .slider-volume::-webkit-slider-track {
          background: transparent;
          height: 6px;
        }
      `}</style>
    </div>
  );
};
