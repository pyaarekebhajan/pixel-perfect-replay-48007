import { describe, expect, it } from "vitest";

import {
  classFacts,
  classOfferings,
  classesForCampus,
  isValidIndianMobileNumber,
} from "@/content/site";

describe("Britti class availability", () => {
  it("offers Playgroup through Grade 3 at both campuses and Grade 4 through Grade 8 only at Pur Road", () => {
    expect(classesForCampus("rama-vihar").map((schoolClass) => schoolClass.label)).toEqual([
      "Playgroup",
      "Nursery",
      "Junior KG",
      "Senior KG",
      "Grade 1",
      "Grade 2",
      "Grade 3",
    ]);

    for (const classId of ["grade-4", "grade-5", "grade-6", "grade-7", "grade-8"] as const) {
      expect(classOfferings(classId).map((offer) => offer.campusId)).toEqual(["pur-road"]);
    }
  });

  it("shows 30 students and 2 teachers for Playgroup through Senior KG at both campuses", () => {
    for (const classId of ["playgroup", "nursery", "junior-kg", "senior-kg"] as const) {
      expect(
        classOfferings(classId).map((offer) => ({
          campusId: offer.campusId,
          classSize: offer.classSize,
          teacherCount: offer.teacherCount,
        })),
      ).toEqual([
        { campusId: "pur-road", classSize: 30, teacherCount: 2 },
        { campusId: "rama-vihar", classSize: 30, teacherCount: 2 },
      ]);
    }
    expect(classFacts.earlyYears).toEqual({ classSize: 30, teacherCount: 2 });
  });

  it("shows 32 seats at Pur Road and 30 students with 2 teachers at Rama Vihar for Grades 1–3", () => {
    for (const classId of ["grade-1", "grade-2", "grade-3"] as const) {
      expect(
        classOfferings(classId).map((offer) => ({
          campusId: offer.campusId,
          classSize: offer.classSize,
          teacherCount: offer.teacherCount,
        })),
      ).toEqual([
        { campusId: "pur-road", classSize: 32, teacherCount: null },
        { campusId: "rama-vihar", classSize: 30, teacherCount: 2 },
      ]);
    }
  });

  it("uses 32 students per class at Pur Road from Grade 1 through Grade 8", () => {
    for (const classId of [
      "grade-1",
      "grade-2",
      "grade-3",
      "grade-4",
      "grade-5",
      "grade-6",
      "grade-7",
      "grade-8",
    ] as const) {
      expect(classOfferings(classId)[0]?.classSize).toBe(32);
    }
  });
});

describe("Indian mobile number validation", () => {
  it("accepts a 10-digit Indian mobile number and rejects invalid lengths or leading digits", () => {
    expect(isValidIndianMobileNumber("9119300212")).toBe(true);
    expect(isValidIndianMobileNumber("911930021")).toBe(false);
    expect(isValidIndianMobileNumber("1911930021")).toBe(false);
    expect(isValidIndianMobileNumber("91193002123")).toBe(false);
  });
});