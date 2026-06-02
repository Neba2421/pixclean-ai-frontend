import {
  useState,
  useCallback,
  useRef
} from "react";

import {
  validateFile
} from "../utils/fileValidator";

import {
  loadImageFromFile
} from "../utils/imageLoader";

import {
  renderWithBackground
} from "../utils/canvasRenderer";

import {
  buildFilename
} from "../utils/filenameBuilder";

import {
  downloadFile
} from "../utils/downloadHelper";

import {
  removeBackground
} from "../services/upload";

import {
  trackEvent
} from "../services/analytics";

export default function useBackgroundRemoval() {
  const [status, setStatus] =
    useState("idle");

  const [progress, setProgress] =
    useState(0);

  const [error, setError] =
    useState(null);

  const [
    processedBlob,
    setProcessedBlob
  ] = useState(null);

  const [
    originalName,
    setOriginalName
  ] = useState("");

  const processedImageRef =
    useRef(null);

  const reset =
    useCallback(() => {
      setStatus("idle");
      setProgress(0);
      setError(null);
      setProcessedBlob(null);
      setOriginalName("");

      processedImageRef.current =
        null;
    }, []);

  const processImage =
    useCallback(
      async file => {
        const validation =
          validateFile(file);

        if (
          !validation.valid
        ) {
          setError(
            validation.error
          );

          setStatus("error");

          return;
        }

        try {
          setStatus(
            "uploading"
          );

          setError(null);

          setOriginalName(
            file.name
          );

          const blob =
            await removeBackground(
              file,
              event => {
                if (
                  event.total
                ) {
                  const percent =
                    Math.round(
                      (
                        event.loaded /
                        event.total
                      ) *
                        100
                    );

                  setProgress(
                    percent
                  );
                }
              }
            );

          setStatus(
            "processing"
          );

          const image =
            await loadImageFromFile(
              blob
            );

          processedImageRef.current =
            image;

          setProcessedBlob(
            blob
          );

          setStatus(
            "success"
          );

          trackEvent(
            "background_removed"
          );
        } catch (err) {
          const statusCode =
            err.response
              ?.status;

          let message =
            "Unexpected error.";

          switch (
            statusCode
          ) {
            case 400:
              message =
                "Invalid image.";
              break;

            case 413:
              message =
                "File too large.";
              break;

            case 415:
              message =
                "Unsupported format.";
              break;

            case 422:
              message =
                "Invalid upload.";
              break;

            case 503:
              message =
                "Processing engine unavailable.";
              break;

            default:
              message =
                err.message ||
                message;
          }

          setError(
            message
          );

          setStatus(
            "error"
          );
        }
      },
      []
    );

  const downloadWithBackground =
    useCallback(
      background => {
        if (
          !processedImageRef.current
        ) {
          return;
        }

        const image =
          processedImageRef.current;

        const dataUrl =
          renderWithBackground(
            image,
            background.color
          );

        const filename =
          buildFilename(
            originalName,
            background.id
          );

        downloadFile(
          dataUrl,
          filename
        );

        trackEvent(
          "download",
          {
            background:
              background.id
          }
        );
      },
      [originalName]
    );

  return {
    status,
    progress,
    error,
    processedBlob,
    processImage,
    downloadWithBackground,
    reset
  };
}
