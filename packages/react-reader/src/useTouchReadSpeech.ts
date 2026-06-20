import { useCallback, useMemo, useState } from "react";
import { BrowserSpeechController } from "@touchread/core";
import type { PlaybackState, SpeechProfile, TouchReadSentence, TouchReadWord } from "@touchread/core";

export type UseTouchReadSpeechOptions = {
  speechProfile?: Partial<SpeechProfile>;
  slowMode?: boolean;
};

export function useTouchReadSpeech(options: UseTouchReadSpeechOptions = {}) {
  const controller = useMemo(() => new BrowserSpeechController(), []);
  const [playbackState, setPlaybackState] = useState<PlaybackState>({ isPlaying: false });
  const [error, setError] = useState<string | undefined>();

  const speakSentence = useCallback(
    (sentence: TouchReadSentence) => {
      setError(undefined);
      setPlaybackState({ isPlaying: true, mode: "sentence", sentenceId: sentence.id, activeWordId: sentence.words[0]?.id, activeWordIndex: 0 });
      controller.speakSentence(
        sentence,
        { profile: options.speechProfile, slowMode: options.slowMode },
        {
          onBoundaryWord: (wordId) => {
            const activeWordIndex = sentence.words.findIndex((word) => word.id === wordId);
            setPlaybackState({
              isPlaying: true,
              mode: "sentence",
              sentenceId: sentence.id,
              activeWordId: wordId,
              activeWordIndex: activeWordIndex >= 0 ? activeWordIndex : undefined
            });
          },
          onEnd: () => setPlaybackState({ isPlaying: false }),
          onError: (speechError) => {
            setError(speechError.message);
            setPlaybackState({ isPlaying: false });
          }
        }
      );
    },
    [controller, options.slowMode, options.speechProfile]
  );

  const speakWord = useCallback(
    (sentence: TouchReadSentence, word: TouchReadWord) => {
      setError(undefined);
      const activeWordIndex = sentence.words.findIndex((item) => item.id === word.id);
      setPlaybackState({
        isPlaying: true,
        mode: "word",
        sentenceId: sentence.id,
        wordId: word.id,
        activeWordId: word.id,
        activeWordIndex: activeWordIndex >= 0 ? activeWordIndex : undefined
      });
      controller.speakWord(
        word,
        { profile: options.speechProfile, slowMode: options.slowMode },
        {
          onEnd: () => setPlaybackState({ isPlaying: false }),
          onError: (speechError) => {
            setError(speechError.message);
            setPlaybackState({ isPlaying: false });
          }
        }
      );
    },
    [controller, options.slowMode, options.speechProfile]
  );

  const stop = useCallback(() => {
    controller.stop();
    setPlaybackState({ isPlaying: false });
  }, [controller]);

  return {
    playbackState,
    error,
    speakSentence,
    speakWord,
    stop
  };
}
