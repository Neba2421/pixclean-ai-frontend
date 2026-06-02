import {
  BACKGROUNDS
} from "../constants/backgrounds";

export default function DownloadPanel({
  onDownload,
  onReset
}) {
  return (
    <div
      className="
      flex
      flex-col
      gap-4
      items-center
      mt-6
    "
    >
      <h3
        className="
        text-xl
        font-semibold
      "
      >
        Download Image
      </h3>

      <div
        className="
        flex
        flex-wrap
        gap-3
        justify-center
      "
      >
        {BACKGROUNDS.map(
          bg => (
            <button
              key={bg.id}
              onClick={() =>
                onDownload(bg)
              }
              className="
                bg-green-600
                hover:bg-green-700
                text-white
                px-5
                py-3
                rounded-lg
                transition
              "
            >
              {bg.label}
            </button>
          )
        )}
      </div>

      <button
        onClick={onReset}
        className="
        text-sm
        text-slate-500
        underline
      "
      >
        Remove another image
      </button>
    </div>
  );
}
