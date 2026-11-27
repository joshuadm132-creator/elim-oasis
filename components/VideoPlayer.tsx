
"use client";

import { useRef, useState } from "react";
import Image from "next/image";

interface AboutVideoProps {
  src: string;
  poster: string;
  title: string;
}

export default function AboutVideo({
  src,
  poster,
  title,
}: AboutVideoProps) {
  const [isOpen, setIsOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const closeVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }

    setIsOpen(false);
  };

  return (
    <>
      {/* Video Thumbnail */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label={`Play ${title}`}
        className="group relative block w-full overflow-hidden text-left"
      >
        <Image
          src={poster}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/40" />

        {/* Play button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-ink shadow-xl transition-transform duration-300 group-hover:scale-110">
            <i className="fas fa-play ml-1 text-2xl" aria-hidden="true" />
          </div>
        </div>

        <span className="sr-only">Play introduction video</span>
      </button>

      {/* Video Modal */}
      {isOpen && (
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
            className="absolute right-6 top-6 z-10 text-white text-3xl hover:text-brand transition-colors"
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
              poster={poster}
              controls
              autoPlay
              playsInline
              className="w-full max-h-[85vh] object-contain"
            >
              Your browser does not support HTML video.
            </video>
          </div>
        </div>
      )}
    </>
  );
}
