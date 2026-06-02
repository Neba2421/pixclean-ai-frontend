const FEATURES = [
  "No Signup",
  "HD Quality",
  "Fast Processing",
  "Privacy First",
  "PNG Download"
];

export default function FeatureBadges() {
  return (
    <div
      className="
      flex
      flex-wrap
      justify-center
      gap-2
      mt-4
    "
    >
      {FEATURES.map(feature => (
        <span
          key={feature}
          className="
            px-3
            py-1
            rounded-full
            bg-blue-50
            text-blue-700
            text-sm
          "
        >
          {feature}
        </span>
      ))}
    </div>
  );
}
