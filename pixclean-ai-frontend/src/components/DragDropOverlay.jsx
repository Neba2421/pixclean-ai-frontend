export default function DragDropOverlay({
  active
}) {
  if (!active) {
    return null;
  }

  return (
    <div
      className="
      fixed
      inset-0
      bg-black/30
      z-50
      flex
      items-center
      justify-center
    "
    >
      <div
        className="
        bg-white
        rounded-2xl
        p-10
        shadow-xl
      "
      >
        <h2
          className="
          text-xl
          font-semibold
        "
        >
          Drop image here
        </h2>
      </div>
    </div>
  );
}
