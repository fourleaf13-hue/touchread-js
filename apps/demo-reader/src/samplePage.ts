import type { TouchReadPage } from "@touchread/core";

export const samplePage: TouchReadPage = {
  id: "camping-page-001",
  width: 768,
  height: 1024,
  language: "en-US",
  sentences: [
    {
      id: "s1",
      text: "We are camping in the backyard.",
      bbox: { x: 88, y: 260, width: 592, height: 64 },
      words: [
        { id: "s1-w1", text: "We", bbox: { x: 94, y: 262, width: 48, height: 58 } },
        { id: "s1-w2", text: "are", bbox: { x: 152, y: 262, width: 62, height: 58 } },
        { id: "s1-w3", text: "camping", bbox: { x: 224, y: 262, width: 132, height: 58 } },
        { id: "s1-w4", text: "in", bbox: { x: 366, y: 262, width: 34, height: 58 } },
        { id: "s1-w5", text: "the", bbox: { x: 410, y: 262, width: 58, height: 58 } },
        { id: "s1-w6", text: "backyard.", bbox: { x: 478, y: 262, width: 156, height: 58 } }
      ]
    },
    {
      id: "s2",
      text: "What do we need to camp?",
      bbox: { x: 88, y: 340, width: 520, height: 64 },
      words: [
        { id: "s2-w1", text: "What", bbox: { x: 94, y: 342, width: 78, height: 58 } },
        { id: "s2-w2", text: "do", bbox: { x: 182, y: 342, width: 44, height: 58 } },
        { id: "s2-w3", text: "we", bbox: { x: 236, y: 342, width: 48, height: 58 } },
        { id: "s2-w4", text: "need", bbox: { x: 294, y: 342, width: 78, height: 58 } },
        { id: "s2-w5", text: "to", bbox: { x: 382, y: 342, width: 36, height: 58 } },
        { id: "s2-w6", text: "camp?", bbox: { x: 428, y: 342, width: 100, height: 58 } }
      ]
    }
  ]
};
