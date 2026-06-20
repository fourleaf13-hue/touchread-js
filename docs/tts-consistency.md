# TTS consistency rules

TouchRead.js treats pronunciation consistency as a product requirement, not just an implementation detail.

## Default rule

Sentence playback and word playback use the same `SpeechProfile` unless the developer explicitly overrides it.

```ts
type SpeechProfile = {
  lang: string;
  voiceURI?: string;
  rate: number;
  pitch: number;
  volume: number;
};
```

## Slow mode

Slow mode is global. When enabled, both sentence and word playback use `0.7x` speed.

This avoids a common child-learning problem: a sentence is spoken by one voice or speed, while the tapped word is spoken differently.

## Browser limitations

The default MVP adapter uses the browser SpeechSynthesis API. Voice availability and boundary-event precision vary across browsers and operating systems.

For production education apps, a cloud TTS adapter with word timestamps is recommended.
