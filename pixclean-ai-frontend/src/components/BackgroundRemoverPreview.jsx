import {
  useState
} from "react";

import {
  BACKGROUNDS
} from "../constants/backgrounds";

import BackgroundSelector
  from "./BackgroundSelector";

import PreviewCanvas
  from "./PreviewCanvas";

export default function BackgroundRemoverPreview({
  processedBlob
}) {
  const [
    activeBackground,
    setActiveBackground
  ] = useState(
    BACKGROUNDS[0]
  );

  return (
    <div
      className="
      flex
      flex-col
      gap-6
    "
    >
      <BackgroundSelector
        active={
          activeBackground
        }
        onSelect={
          setActiveBackground
        }
      />

      <PreviewCanvas
        blob={processedBlob}
        background={
          activeBackground
        }
      />
    </div>
  );
}
