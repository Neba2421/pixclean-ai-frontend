export default function ProgressBar({
  percent
}) {
  return (
    <div className="w-full bg-slate-200 rounded-full h-3">
      <div
        className="
          bg-primary
          h-3
          rounded-full
          transition-all
          duration-300
        "
        style={{
          width: `${percent}%`
        }}
      />
    </div>
  );
}
