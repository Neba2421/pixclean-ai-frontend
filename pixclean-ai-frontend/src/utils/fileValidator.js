import {
  ALLOWED_TYPES,
  MAX_FILE_SIZE
} from "../constants/limits";

export function validateFile(file) {
  if (!file) {
    return {
      valid: false,
      error: "No file selected."
    };
  }

  if (
    !ALLOWED_TYPES.includes(file.type)
  ) {
    return {
      valid: false,
      error:
        "Only JPG, PNG and WEBP images are supported."
    };
  }

  if (
    file.size > MAX_FILE_SIZE
  ) {
    return {
      valid: false,
      error:
        "Image exceeds 5 MB upload limit."
    };
  }

  return {
    valid: true,
    error: null
  };
}
