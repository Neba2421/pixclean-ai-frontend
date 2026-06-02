import {
  describe,
  it,
  expect
} from "vitest";

import {
  validateFile
} from "../src/utils/fileValidator";

describe(
  "validateFile",
  () => {
    it(
      "accepts png",
      () => {
        const file =
          new File(
            ["a"],
            "a.png",
            {
              type:
                "image/png"
            }
          );

        expect(
          validateFile(
            file
          ).valid
        ).toBe(true);
      }
    );
  }
);
