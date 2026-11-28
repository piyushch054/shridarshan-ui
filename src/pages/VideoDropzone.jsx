import { useEffect, useRef, useState } from "react";
import MainLayout from "../layouts/MainLayout";

const maxSize = 100 * 1024 * 1024;
const allowedExtensions = /\.(mp4|mov|webm|hevc)$/i;

export default function VideoDropzone() {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [dragging, setDragging] = useState(false);

  function chooseFile(files) {
    setFile(null);
    if (files.length !== 1) {
      setMessage("Please select one video file.");
      return;
    }
    const selected = files[0];
    if (!allowedExtensions.test(selected.name)) {
      setMessage("Choose an MP4, MOV, WebM or HEVC file.");
    } else if (selected.size > maxSize) {
      setMessage("The video must be no larger than 100 MB.");
    } else {
      setMessage("Checking video dimensions and duration...");
      setFile(selected);
    }
  }

  useEffect(() => {
    if (!file) return undefined;
    const url = URL.createObjectURL(file);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      if (!Number.isFinite(video.duration) || !video.videoWidth || !video.videoHeight) {
        setMessage("Could not verify this video's dimensions or duration.");
      } else if (video.duration > 60) {
        setMessage("The video must be 60 seconds or less.");
      } else if (Math.abs(video.videoWidth / video.videoHeight - 9 / 16) > 0.01) {
        setMessage("Please choose a vertical 9:16 video.");
      } else {
        setMessage("Video is ready for preview only. It has not been uploaded or sent.");
      }
    };
    video.onerror = () => setMessage("This browser could not read the video. Try a supported MP4, MOV or WebM file.");
    video.src = url;
    return () => {
      video.onloadedmetadata = null;
      video.onerror = null;
      video.removeAttribute("src");
      video.load();
      URL.revokeObjectURL(url);
    };
  }, [file]);

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);
    chooseFile(event.dataTransfer.files);
  }

  return (
    <MainLayout>
      <main className="bg-white px-4 py-10 sm:px-6 sm:py-16">
        <section aria-labelledby="video-dropzone-title" className="relative mx-auto w-full max-w-[816px] bg-[#fbf7f1] px-5 pt-[67px] pb-[50px] text-center font-['Poppins',sans-serif] sm:px-12">
          <a href="#home" aria-label="Close video upload preview" className="absolute top-6 right-6 grid h-8 w-8 place-items-center text-[#161616] focus-visible:outline-2 focus-visible:outline-[#660033]">
            <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="2" aria-hidden="true"><path d="M4 4l16 16M20 4 4 20" /></svg>
          </a>
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-xl bg-white text-[#660033] shadow-[0_3px_5px_rgba(0,0,0,0.12)]">
            <svg viewBox="0 0 24 24" className="h-7 w-7 fill-none stroke-current" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="4" width="15" height="16" rx="1" /><path d="m17.5 9 4-3v12l-4-3M7 16h6" /><circle cx="10" cy="10" r="2" /></svg>
          </div>
          <h1 id="video-dropzone-title" className="mt-4! font-['Cormorant_Garamond',serif] text-[30px] leading-tight font-medium text-[#171313] sm:text-[34px]">Upload Video Review or Atelier Reel</h1>
          <p className="mt-2! text-[13px] text-[#58494e]">Vertical 9:16 Format Video</p>

          <div onDragEnter={(event) => { event.preventDefault(); setDragging(true); }} onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = "copy"; }} onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false); }} onDrop={handleDrop} className={`mx-auto mt-4 flex min-h-[193px] w-full max-w-[474px] flex-col items-center justify-center gap-3 border border-dashed px-4 py-6 sm:flex-row ${dragging ? "border-[#660033] bg-[#660033]/5" : "border-[#ded3ca]"}`}>
            <input ref={inputRef} type="file" accept=".mp4,.mov,.webm,.hevc,video/mp4,video/quicktime,video/webm" className="hidden" onChange={(event) => { chooseFile(event.target.files); event.target.value = ""; }} />
            <button type="button" onClick={() => inputRef.current.click()} className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-[#660033] px-6 text-[10px]! font-semibold tracking-[0.08em] text-white! hover:bg-[#810e49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660033]">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true"><path d="M3 9h18v11H3zM3 9V4h18v5M7 4l3 5M14 4l3 5" /></svg>
              SELECT VIDEO FILE
            </button>
            <span className="text-[11px] font-medium tracking-[0.03em] text-[#660033]">OR DRAG ARCHIVAL FOOTAGE HERE</span>
          </div>

          {file && <p className="mx-auto mt-3! max-w-[474px] break-all text-xs text-[#58494e]">{file.name}</p>}
          {message && <p role="status" aria-live="polite" className="mx-auto mt-2! max-w-[474px] text-xs leading-5 text-[#660033]">{message}</p>}
          <div className="mt-10 flex flex-wrap justify-center gap-2 text-[11px] text-[#8d8986]">
            <span className="bg-white px-3 py-1.5">MP4, MOV, WEBM, HEVC</span>
            <span className="bg-white px-3 py-1.5">MAX 100 MB</span>
            <span className="bg-white px-3 py-1.5">UP TO 60 SECONDS</span>
          </div>
          <p className="mt-4! text-[10px] text-[#8d8986]">Preview only. Videos are not uploaded or saved.</p>
        </section>
      </main>
    </MainLayout>
  );
}
