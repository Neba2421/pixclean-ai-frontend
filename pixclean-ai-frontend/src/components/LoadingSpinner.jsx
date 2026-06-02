export default function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center p-8">
      <div
        className="
          h-10
          w-10
          rounded-full
          border-4
          border-primary
          border-t-transparent
          animate-spin
        "
      />
    </div>
  );
}
