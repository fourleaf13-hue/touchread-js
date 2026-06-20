import type { CSSProperties } from "react";
import type { BoundingBox, SpeechProfile, TouchReadPage } from "@touchread/core";
import { useTouchReadSpeech } from "./useTouchReadSpeech";

export type TouchReadPageViewProps = {
  page: TouchReadPage;
  slowMode?: boolean;
  speechProfile?: Partial<SpeechProfile>;
  showTranscript?: boolean;
  showDebugBoxes?: boolean;
};

function toPercentBox(box: BoundingBox, page: TouchReadPage): CSSProperties {
  return {
    left: `${(box.x / page.width) * 100}%`,
    top: `${(box.y / page.height) * 100}%`,
    width: `${(box.width / page.width) * 100}%`,
    height: `${(box.height / page.height) * 100}%`
  };
}

export function TouchReadPageView({
  page,
  slowMode = false,
  speechProfile,
  showTranscript = true,
  showDebugBoxes = true
}: TouchReadPageViewProps) {
  const { playbackState, error, speakSentence, speakWord, stop } = useTouchReadSpeech({ slowMode, speechProfile: { lang: page.language ?? "en-US", ...speechProfile } });
  const activeSentence = page.sentences.find((sentence) => sentence.id === playbackState.sentenceId);

  return (
    <div className="tr-reader">
      <div className="tr-reader__toolbar">
        <div className="tr-reader__title">TouchRead.js Demo</div>
        <button className="tr-reader__button" type="button" onClick={stop}>Stop</button>
        <span className="tr-reader__mode">{slowMode ? "Slow mode 0.7x" : "Normal speed"}</span>
      </div>

      <div className="tr-reader__pageWrap">
        <div className="tr-reader__page" style={{ aspectRatio: `${page.width} / ${page.height}` }}>
          {page.imageUrl ? <img className="tr-reader__image" src={page.imageUrl} alt="Read-aloud page" /> : <div className="tr-reader__blankPage" />}

          {page.sentences.map((sentence) => {
            const sentenceActive = playbackState.sentenceId === sentence.id;
            const sentenceStyle = toPercentBox(sentence.bbox, page);
            return (
              <button
                key={sentence.id}
                type="button"
                className={`tr-reader__sentenceBox ${sentenceActive ? "tr-reader__sentenceBox--active" : ""} ${showDebugBoxes ? "tr-reader__sentenceBox--debug" : ""}`}
                style={sentenceStyle}
                aria-label={`Read sentence: ${sentence.text}`}
                onClick={() => speakSentence(sentence)}
              >
                <span className="tr-reader__sentenceText">{sentence.text}</span>
              </button>
            );
          })}

          {page.sentences.flatMap((sentence) =>
            sentence.words
              .filter((word) => word.bbox)
              .map((word) => {
                const wordActive = playbackState.activeWordId === word.id;
                return (
                  <button
                    key={word.id}
                    type="button"
                    className={`tr-reader__wordBox ${wordActive ? "tr-reader__wordBox--active" : ""} ${showDebugBoxes ? "tr-reader__wordBox--debug" : ""}`}
                    style={toPercentBox(word.bbox!, page)}
                    aria-label={`Read word: ${word.text}`}
                    onClick={(event) => {
                      event.stopPropagation();
                      speakWord(sentence, word);
                    }}
                  >
                    <span>{word.text}</span>
                  </button>
                );
              })
          )}
        </div>
      </div>

      {showTranscript && activeSentence ? (
        <div className="tr-reader__transcript" aria-live="polite">
          {activeSentence.words.map((word) => (
            <button
              key={word.id}
              type="button"
              className={`tr-reader__transcriptWord ${playbackState.activeWordId === word.id ? "tr-reader__transcriptWord--active" : ""}`}
              onClick={() => speakWord(activeSentence, word)}
            >
              {word.text}
            </button>
          ))}
        </div>
      ) : null}

      {error ? <div className="tr-reader__error">{error}</div> : null}
    </div>
  );
}
