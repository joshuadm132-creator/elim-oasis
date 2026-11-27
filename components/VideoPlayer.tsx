"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

interface AboutVideoProps {
  src: string;
  poster: string;
  title: string;
}

export default function AboutVideo({ src, poster, title }: AboutVideoProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setIsOpen(false);
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    // Attempt playback immediately when modal opens
    videoRef.current?.play().catch(() => {
      // Fallback: user can press play via native controls if browser policy blocks unmuted autoplay
    });

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* Video Thumbnail */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Play ${title}`}
        className="group absolute inset-0 h-full w-full overflow-hidden text-left"
      >
        <Image
          src={poster}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-ink shadow-xl transition-transform duration-300 group-hover:scale-110">
            <i className="fas fa-play ml-1 text-2xl" aria-hidden="true" />
          </div>
        </div>
      </button>

      {/* Video Modal rendered at document.body level */}
      {mounted &&
        isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
            onClick={closeVideo}
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <button
              type="button"
              onClick={closeVideo}
              aria-label="Close video"
              className="absolute right-6 top-6 z-10 text-3xl text-white transition-colors hover:text-brand"
            >
              &times;
            </button>

            <div
              className="w-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                ref={videoRef}
                src={src}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="max-h-[85vh] w-full rounded-sm bg-black object-contain"
                onError={(e) => {
                  const err = e.currentTarget.error;
                  console.error("Video error:", err?.code, err?.message, src);
                }}
              >
                Your browser does not support HTML video.
              </video>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}