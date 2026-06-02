export default function Footer() {
  return (
    <footer
      className="
      mt-20
      border-t
      border-slate-200
      py-8
      text-center
      text-sm
      text-slate-500
    "
    >
      <p>
        ©{" "}
        {new Date().getFullYear()}
        {" "}
        PixClean AI
      </p>

      <p className="mt-2">
        Powered by FastAPI,
        Rembg & Silueta
      </p>
    </footer>
  );
}
