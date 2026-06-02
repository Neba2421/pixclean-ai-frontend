import {
  useRef,
  useState
} from "react";

import DragDropOverlay
  from "./DragDropOverlay";

export default function UploadZone({
  onFileSelect,
  disabled
}) {
  const inputRef =
    useRef(null);

  const [
    dragging,
    setDragging
  ] = useState(false);

  const selectFile =
    file => {
      if (
        file &&
        !disabled
      ) {
        onFileSelect(file);
      }
    };

  return (
    <>
      <DragDropOverlay
        active={dragging}
      />

      <div
        onClick={() =>
          inputRef.current?.click()
        }
        onDragOver={e => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() =>
          setDragging(false)
        }
        onDrop={e => {
          e.preventDefault();

          setDragging(false);

          selectFile(
            e.dataTransfer
              .files[0]
          );
        }}
        className="
          border-2
          border-dashed
          border-slate-300
          rounded-3xl
          p-12
          cursor-pointer
          text-center
          bg-white
        "
      >
        <input
          ref={inputRef}
          type="file"
          hidden
          accept="
          image/jpeg,
          image/png,
          image/webp
          "
          onChange={e =>
            selectFile(
              e.target.files[0]
            )
          }
        />

        <h2
          className="
          text-xl
          font-semibold
        "
        >
          Upload Image
        </h2>

        <p
          className="
          text-slate-500
          mt-2
        "
        >
          Drag & Drop or Browse
        </p>
      </div>
    </>
  );
}
