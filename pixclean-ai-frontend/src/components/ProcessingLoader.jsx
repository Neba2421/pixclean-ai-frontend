import ProgressBar
  from "./ProgressBar";

import LoadingSpinner
  from "./LoadingSpinner";

export default function ProcessingLoader({
  progress,
  status
}) {
  return (
    <div
      className="
      bg-white
      rounded-xl
      p-6
      shadow-sm
    "
    >
      <h3
        className="
        font-medium
        mb-4
      "
      >
        {status === "uploading"
          ? "Uploading..."
          : "Removing Background..."}
      </h3>

      {status ===
      "uploading" ? (
        <ProgressBar
          percent={progress}
        />
      ) : (
        <LoadingSpinner />
      )}
    </div>
  );
}
