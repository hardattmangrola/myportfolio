"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "portfolio_sound_muted";

type SoundContextValue = {
  isMuted: boolean;
  toggleMute: () => void;
  playClick: () => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [isMuted, setIsMuted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "true") {
        setIsMuted(true);
        isMutedRef.current = true;
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const getAudioContext = useCallback((): AudioContext | null => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  // Pre-warm and unlock AudioContext on the earliest user gesture
  useEffect(() => {
    const unlockAudio = () => {
      const ctx = getAudioContext();
      if (ctx && ctx.state === "suspended") {
        void ctx.resume();
      }
    };

    window.addEventListener("pointerdown", unlockAudio, {
      capture: true,
      passive: true,
    });
    window.addEventListener("keydown", unlockAudio, {
      capture: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("pointerdown", unlockAudio, { capture: true });
      window.removeEventListener("keydown", unlockAudio, { capture: true });
    };
  }, [getAudioContext]);

  const scheduleTap = useCallback((ctx: AudioContext) => {
    const now = ctx.currentTime;

    // Smooth soft-attack harmonic tap ("droplet / wood" aesthetic)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(185, now + 0.032);

    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.linearRampToValueAtTime(0.048, now + 0.003);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);

    // Gentle airy harmonic overtone for subtle glassy sheen
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(860, now);
    overtone.frequency.exponentialRampToValueAtTime(420, now + 0.022);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.linearRampToValueAtTime(0.014, now + 0.002);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.024);

    overtone.connect(overtoneGain);
    overtoneGain.connect(ctx.destination);
    overtone.start(now);
    overtone.stop(now + 0.026);
  }, []);

  const triggerTactileClick = useCallback(() => {
    try {
      const ctx = getAudioContext();
      if (!ctx) return;

      if (ctx.state === "suspended") {
        void ctx.resume().then(() => {
          scheduleTap(ctx);
        });
        return;
      }

      scheduleTap(ctx);
    } catch {
      // Ignore Web Audio errors in unsupported environments
    }
  }, [getAudioContext, scheduleTap]);

  const playClick = useCallback(() => {
    if (isMutedRef.current) return;
    triggerTactileClick();
  }, [triggerTactileClick]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      isMutedRef.current = next;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      if (!next) {
        triggerTactileClick();
      }
      return next;
    });
  }, [triggerTactileClick]);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest(
        'a, button, [role="button"], [data-sound]'
      );
      if (!interactive) return;

      if (
        interactive.hasAttribute("data-sound-toggle") ||
        interactive.hasAttribute("data-sound-ignore")
      ) {
        return;
      }

      if ((interactive as HTMLButtonElement).disabled) return;

      playClick();
    };

    document.addEventListener("click", handleDocumentClick);
    return () => document.removeEventListener("click", handleDocumentClick);
  }, [playClick]);

  return (
    <SoundContext.Provider value={{ isMuted, toggleMute, playClick }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) {
    throw new Error("useSound must be used within a SoundProvider");
  }
  return ctx;
}
