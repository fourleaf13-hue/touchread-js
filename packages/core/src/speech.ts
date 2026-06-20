import type { SpeechProfile, TouchReadSentence, TouchReadWord } from "./types";
import { estimateWordTimings, findActiveWordId, mapCharIndexToWordId } from "./timing";

export const DEFAULT_SPEECH_PROFILE: SpeechProfile = {
  lang: "en-US",
  rate: 1,
  pitch: 1,
  volume: 1
};

export const SLOW_SPEECH_RATE = 0.7;

export type SpeakCallbacks = {
  onStart?: () => void;
  onBoundaryWord?: (wordId: string) => void;
  onEnd?: () => void;
  onError?: (error: Error) => void;
};

export type BrowserSpeechOptions = {
  profile?: Partial<SpeechProfile>;
  slowMode?: boolean;
};

function resolveProfile(options?: BrowserSpeechOptions): SpeechProfile {
  const merged = { ...DEFAULT_SPEECH_PROFILE, ...(options?.profile ?? {}) };
  return {
    ...merged,
    rate: options?.slowMode ? SLOW_SPEECH_RATE : merged.rate
  };
}

function getBrowserVoice(profile: SpeechProfile): SpeechSynthesisVoice | undefined {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return undefined;
  const voices = window.speechSynthesis.getVoices();
  return voices.find((voice) => voice.voiceURI === profile.voiceURI) ?? voices.find((voice) => voice.lang === profile.lang);
}

function createUtterance(text: string, profile: SpeechProfile): SpeechSynthesisUtterance {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = profile.lang;
  utterance.rate = profile.rate;
  utterance.pitch = profile.pitch;
  utterance.volume = profile.volume;
  const voice = getBrowserVoice(profile);
  if (voice) utterance.voice = voice;
  return utterance;
}

export class BrowserSpeechController {
  private fallbackTimer?: number;
  private startedAt = 0;

  stop(): void {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (this.fallbackTimer) {
      window.clearInterval(this.fallbackTimer);
      this.fallbackTimer = undefined;
    }
  }

  speakSentence(sentence: TouchReadSentence, options?: BrowserSpeechOptions, callbacks?: SpeakCallbacks): void {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      callbacks?.onError?.(new Error("Browser SpeechSynthesis is not available."));
      return;
    }

    this.stop();
    const profile = resolveProfile(options);
    const utterance = createUtterance(sentence.text, profile);
    const fallbackTimings = estimateWordTimings(sentence, profile.rate);
    let receivedBoundaryEvent = false;

    utterance.onstart = () => {
      this.startedAt = Date.now();
      callbacks?.onStart?.();
      this.fallbackTimer = window.setInterval(() => {
        if (receivedBoundaryEvent) return;
        const elapsed = Date.now() - this.startedAt;
        const activeWordId = findActiveWordId(fallbackTimings, elapsed);
        if (activeWordId) callbacks?.onBoundaryWord?.(activeWordId);
      }, 80);
    };

    utterance.onboundary = (event) => {
      receivedBoundaryEvent = true;
      const wordId = mapCharIndexToWordId(sentence, event.charIndex);
      if (wordId) callbacks?.onBoundaryWord?.(wordId);
    };

    utterance.onend = () => {
      this.clearFallbackTimer();
      callbacks?.onEnd?.();
    };

    utterance.onerror = (event) => {
      this.clearFallbackTimer();
      callbacks?.onError?.(new Error(`Speech synthesis failed: ${event.error}`));
    };

    window.speechSynthesis.speak(utterance);
  }

  speakWord(word: TouchReadWord, options?: BrowserSpeechOptions, callbacks?: SpeakCallbacks): void {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      callbacks?.onError?.(new Error("Browser SpeechSynthesis is not available."));
      return;
    }

    this.stop();
    const profile = resolveProfile(options);
    const utterance = createUtterance(word.text, profile);
    utterance.onstart = () => callbacks?.onStart?.();
    utterance.onend = () => callbacks?.onEnd?.();
    utterance.onerror = (event) => callbacks?.onError?.(new Error(`Speech synthesis failed: ${event.error}`));
    window.speechSynthesis.speak(utterance);
  }

  private clearFallbackTimer(): void {
    if (this.fallbackTimer) {
      window.clearInterval(this.fallbackTimer);
      this.fallbackTimer = undefined;
    }
  }
}
