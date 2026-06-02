import { useEffect, useState } from "react";
import { checkHealth } from "../services/health";

export default function HealthStatus() {
  const [healthy, setHealthy] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        await checkHealth();

        if (mounted) {
          setHealthy(true);
        }
      } catch {
        if (mounted) {
          setHealthy(false);
        }
      }
    }

    load();

    const timer = setInterval(
      load,
      60000
    );

    return () => {
      mounted = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <div
      className={`
        px-3
        py-1
        rounded-full
        text-xs
        font-medium
        ${
          healthy
            ? "bg-green-100 text-green-700"
            : "bg-red-100 text-red-700"
        }
      `}
    >
      {healthy
        ? "API Online"
        : "API Offline"}
    </div>
  );
}
