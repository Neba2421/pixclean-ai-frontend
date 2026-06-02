export function buildFilename(
  originalName,
  backgroundId
) {
  const baseName =
    originalName.replace(
      /\.[^/.]+$/,
      ""
    );

  return `${baseName}-${backgroundId}.png`;
}
