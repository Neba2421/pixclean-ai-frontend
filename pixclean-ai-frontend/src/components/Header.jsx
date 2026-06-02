import HealthStatus
  from "./HealthStatus";

export default function Header() {
  return (
    <header
      className="
      sticky
      top-0
      z-40
      bg-white/90
      backdrop-blur
      border-b
      border-slate-200
    "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        py-4
        flex
        items-center
        justify-between
      "
      >
        <div>
          <h1
            className="
            text-2xl
            font-bold
            text-primary
          "
          >
            PixClean AI
          </h1>

          <p
            className="
            text-xs
            text-slate-500
          "
          >
            AI Background Remover
          </p>
        </div>

        <HealthStatus />
      </div>
    </header>
  );
}
