import { useState } from "react";
import { TouchReadPageView } from "@touchread/react-reader";
import "../../../packages/react-reader/src/styles.css";
import { samplePage } from "./samplePage";
import "./app.css";

export function App() {
  const [slowMode, setSlowMode] = useState(true);
  const [showDebugBoxes, setShowDebugBoxes] = useState(true);

  return (
    <main className="appShell">
      <section className="hero">
        <div>
          <p className="eyebrow">Open-source read-aloud engine</p>
          <h1>TouchRead.js</h1>
          <p className="heroCopy">
            Tap a sentence to hear the whole sentence. Tap one word to hear just that word. During sentence playback, the active word is highlighted for visual tracking.
          </p>
        </div>
        <div className="controls">
          <label>
            <input type="checkbox" checked={slowMode} onChange={(event) => setSlowMode(event.target.checked)} />
            Slow mode 0.7x
          </label>
          <label>
            <input type="checkbox" checked={showDebugBoxes} onChange={(event) => setShowDebugBoxes(event.target.checked)} />
            Show tap regions
          </label>
        </div>
      </section>

      <TouchReadPageView page={samplePage} slowMode={slowMode} showDebugBoxes={showDebugBoxes} />
    </main>
  );
}
