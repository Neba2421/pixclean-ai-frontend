import {
  useEffect,
  useState
} from "react";

export default function PreviewCanvas({
  blob,
  background
}) {
  const [url, setUrl] =
    useState("");

  useEffect(() => {
    if (!blob) return;

    const objectUrl =
      URL.createObjectURL(
        blob
      );

    setUrl(objectUrl);

    return () =>
      URL.revokeObjectURL(
        objectUrl
      );
  }, [blob]);

  return (
    <div
      className="
      rounded-xl
      overflow-hidden
      border
      border-slate-200
    "
      style={{
        background:
          background?.color ||
          "transparent"
      }}
    >
      {url && (
        <img
          src={url}
          alt="Preview"
          className="
          w-full
          h-auto
        "
        />
      )}
    </div>
  );
}
