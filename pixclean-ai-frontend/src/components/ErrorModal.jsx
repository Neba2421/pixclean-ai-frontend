export default function ErrorModal({
  message,
  onClose
}) {
  if (!message) {
    return null;
  }

  return (
    <div
      className="
      fixed
      inset-0
      z-50
      bg-black/40
      flex
      items-center
      justify-center
      p-4
    "
    >
      <div
        className="
        bg-white
        rounded-2xl
        shadow-xl
        max-w-md
        w-full
        p-6
      "
      >
        <h2
          className="
          text-red-600
          text-lg
          font-semibold
          mb-2
        "
        >
          Upload Error
        </h2>

        <p className="text-slate-600">
          {message}
        </p>

        <button
          onClick={onClose}
          className="
            mt-4
            w-full
            bg-red-500
            text-white
            py-2
            rounded-lg
          "
        >
          Close
        </button>
      </div>
    </div>
  );
}
