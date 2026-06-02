export function loadImageFromFile(
  fileOrBlob
) {
  return new Promise(
    (resolve, reject) => {
      const url =
        URL.createObjectURL(
          fileOrBlob
        );

      const image =
        new Image();

      image.onload = () => {
        URL.revokeObjectURL(
          url
        );

        resolve(image);
      };

      image.onerror = () => {
        URL.revokeObjectURL(
          url
        );

        reject(
          new Error(
            "Unable to load image."
          )
        );
      };

      image.src = url;
    }
  );
}
