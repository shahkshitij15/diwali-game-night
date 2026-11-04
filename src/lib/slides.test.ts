import { describe, expect, it } from "vitest";
import { slides } from "./slides";

describe("top-three scoring", () => {
  for (const topic of ["Bollywood actors", "swap lives", "zombie apocalypse", "favourite city in the Bay Area"]) {
    it(`awards ranks one, two and three 1, 2 and 3 points for ${topic}`, () => {
      const question = slides.find((slide) => slide.kind === "question" && slide.text.includes(topic));
      expect(question?.kind).toBe("question");
      if (question?.kind !== "question") throw new Error("Question missing");
      expect(question.scoring).toEqual([1, 2, 3]);
    });
  }
});