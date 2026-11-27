
type AboutVideoProps = {
  src: string;
  poster: string;
};

export default function AboutVideo({
  src,
  poster,
}: AboutVideoProps) {
  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      className="absolute inset-0 h-full w-full object-cover"
    >
      <source src={src} type="video/mp4" />
      Your browser does not support HTML video.
    </video>
  );
}
