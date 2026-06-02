import useBackgroundRemoval
  from "../hooks/useBackgroundRemoval";

import Header
  from "../components/Header";

import Footer
  from "../components/Footer";

import UploadZone
  from "../components/UploadZone";

import FeatureBadges
  from "../components/FeatureBadges";

import ProcessingLoader
  from "../components/ProcessingLoader";

import ErrorModal
  from "../components/ErrorModal";

import BackgroundRemoverPreview
  from "../components/BackgroundRemoverPreview";

import DownloadPanel
  from "../components/DownloadPanel";

export default function Home() {
  const {
    status,
    progress,
    error,
    processedBlob,
    processImage,
    downloadWithBackground,
    reset
  } =
    useBackgroundRemoval();

  const loading =
    status ===
      "uploading" ||
    status ===
      "processing";

  const success =
    status ===
    "success";

  return (
    <div
      className="
      min-h-screen
      bg-slate-50
      flex
      flex-col
    "
    >
      <Header />

      <main
        className="
        flex-1
        max-w-5xl
        mx-auto
        px-6
        py-12
      "
      >
        {!success && (
          <>
            <div
              className="
              text-center
              mb-10
            "
            >
              <h1
                className="
                text-5xl
                font-bold
              "
              >
                Remove
                Backgrounds
                Instantly
              </h1>

              <p
                className="
                text-slate-500
                mt-4
              "
              >
                Upload any image
                and get a clean
                transparent PNG
                in seconds.
              </p>

              <FeatureBadges />
            </div>

            <UploadZone
              disabled={
                loading
              }
              onFileSelect={
                processImage
              }
            />

            {loading && (
              <div
                className="
                mt-8
              "
              >
                <ProcessingLoader
                  progress={
                    progress
                  }
                  status={
                    status
                  }
                />
              </div>
            )}
          </>
        )}

        {success && (
          <>
            <BackgroundRemoverPreview
              processedBlob={
                processedBlob
              }
            />

            <DownloadPanel
              onDownload={
                downloadWithBackground
              }
              onReset={
                reset
              }
            />
          </>
        )}
      </main>

      <Footer />

      <ErrorModal
        message={error}
        onClose={reset}
      />
    </div>
  );
}
