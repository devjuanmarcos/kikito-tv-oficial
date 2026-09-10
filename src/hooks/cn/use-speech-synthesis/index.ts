"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface SpeakOptions {
  text: string;
  /** SpeechSynthesisUtterance.voice */
  voice?: SpeechSynthesisVoice | null;
  /** 0.1–10, default 1 */
  rate?: number;
  /** 0–2, default 1 */
  pitch?: number;
  /** 0–1, default 1 */
  volume?: number;
  lang?: string;
}

export interface UseSpeechSynthesis {
  speak: (options: SpeakOptions) => void;
  cancel: () => void;
  speaking: boolean;
  supported: boolean;
  voices: SpeechSynthesisVoice[];
}

/**
 * Wrapper mínimo sobre a Web Speech API (`window.speechSynthesis`).
 * Substitui o pacote abandonado `react-speech-kit` (peer `react@^16.8`,
 * sem release desde 2020) — a superfície usada era só `speak`/`cancel`.
 */
export function useSpeechSynthesis(): UseSpeechSynthesis {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    setSupported(true);

    const loadVoices = () => setVoices(window.speechSynthesis.getVoices());
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = useCallback(({ text, voice, rate = 1, pitch = 1, volume = 1, lang }: SpeakOptions) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const utterance = new SpeechSynthesisUtterance(text);
    if (voice) utterance.voice = voice;
    if (lang) utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.volume = volume;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    utteranceRef.current = utterance;
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, []);

  const cancel = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    setSpeaking(false);
    window.speechSynthesis.cancel();
  }, []);

  return { speak, cancel, speaking, supported, voices };
}
