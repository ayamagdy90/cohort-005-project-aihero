import { describe, expect, it } from "vitest";
import { isLapsed } from "./enrollments";

describe("isLapsed", () => {
<<<<<<< HEAD
  it("is false while the student still has an Enrollment", () => {
    expect(isLapsed({ enrollmentId: 12 })).toBe(false);
  });

  it("is true once the student's Enrollment has ended", () => {
=======
  it("is false while the learner still has a place on the course", () => {
    expect(isLapsed({ enrollmentId: 12 })).toBe(false);
  });

  it("is true once the learner's place has been taken away", () => {
>>>>>>> 3fbf12327211607498eedc73306a7fdf1a0199bc
    expect(isLapsed({ enrollmentId: null })).toBe(true);
  });
});
