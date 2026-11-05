import { describe, expect, it } from "vitest";
import { slides } from "./slides";

function question(containing: string) {
  const slide = slides.find((s) => s.kind === "question" && s.text.includes(containing));
  if (slide?.kind !== "question") throw new Error(`Question about "${containing}" is missing`);
  return slide;
}

describe("Baymisal question scoring and answers", () => {
  it("awards favourite actors 1, 2 and 2 points and hints at the tie", () => {
    const q = question("favourite Bollywood actors");
    expect(q.scoring).toEqual([1, 2, 2]);
    expect(q.hints).toEqual(["It's a tie for second and third place."]);
    expect(q.answer).toBe("1. Ranveer Singh\n2. Hrithik Roshan\n3. SRK");
  });

  it("awards one point per right guess for the swap-lives question", () => {
    const q = question("swap lives");
    expect(q.scoringText).toBe("1 point for each right guess");
    expect(q.scoring).toBeUndefined();
    expect(q.hints).toEqual(["It was a tie, with each of them receiving 3 votes."]);
    expect(q.answer).toBe("1. Akshay\n2. Meghna\n3. Tirth");
  });

  it("asks for the top 2 zombie survivors and awards 1 and 2 points", () => {
    const q = question("zombie apocalypse");
    expect(q.text).toContain("Guess the top 2.");
    expect(q.scoring).toEqual([1, 2]);
    expect(q.answer).toBe("1. Priyal\n2. Akshay");
  });

  it("asks for the Bay Area vote counts with no points and reveals 6 and 5", () => {
    const q = question("how many votes each city got");
    expect(q.text).toContain("Palo Alto");
    expect(q.text).toContain("San Francisco");
    expect(q.scoring).toBeUndefined();
    expect(q.scoringText).toBeUndefined();
    expect(q.answer).toBe("San Francisco: 6 votes\nPalo Alto: 5 votes");
  });
});
