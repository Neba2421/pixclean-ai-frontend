export function renderWithBackground(
  image,
  backgroundColor
) {
  const canvas =
    document.createElement(
      "canvas"
    );

  canvas.width =
    image.width;

  canvas.height =
    image.height;

  const ctx =
    canvas.getContext("2d");

  if (backgroundColor) {
    ctx.fillStyle =
      backgroundColor;

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );
  }

  ctx.drawImage(
    image,
    0,
    0
  );

  return canvas.toDataURL(
    "image/png"
  );
}
