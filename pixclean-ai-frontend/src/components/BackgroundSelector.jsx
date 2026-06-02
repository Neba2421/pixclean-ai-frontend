import {
  BACKGROUNDS
} from "../constants/backgrounds";

export default function BackgroundSelector({
  active,
  onSelect
}) {
  return (
    <div
      className="
      flex
      flex-wrap
      gap-2
      justify-center
    "
    >
      {BACKGROUNDS.map(
        background => (
          <button
            key={
              background.id
            }
            onClick={() =>
              onSelect(
                background
              )
            }
            className={`
              px-4
              py-2
              rounded-lg
              border
              transition
              ${
                active?.id ===
                background.id
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-300 bg-white"
              }
            `}
          >
            {
              background.label
            }
          </button>
        )
      )}
    </div>
  );
}
