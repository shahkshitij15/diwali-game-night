import { describe, expect, it } from "vitest";
import { slides } from "./slides";

describe("top-three scoring", () => {
  for (const questionNumber of [2, 3, 4, 5]) {
    it(`awards ranks one, two and three 1, 2 and 3 points in Question ${questionNumber}`, () => {
      const question = slides.find((slide) => slide.kind === "question" && slide.heading === `Question ${questionNumber}`);
      expect(question?.kind).toBe("question");
      if (question?.kind !== "question") throw new Error("Question missing");
      expect(question.scoring).toEqual([1, 2, 3]);
    });
  }
});