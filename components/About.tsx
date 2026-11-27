import Image from "next/image";
import { siteConfig } from "@/config/site";
import Reveal from "@/components/Reveal";
import AboutVideo from "./VideoPlayer";
export default function About() {
  const { about } = siteConfig;

  return (
    <section id="about" className="bg-ink py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* <Reveal> */}
          <div className="grid grid-cols-1 gap-y-16 gap-x-16 lg:grid-cols-2 lg:items-center">
            {/* LEFT COLUMN: Introduction Video */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              {/* Decorative brand shadow */}
              <div className="absolute inset-0 translate-x-5 translate-y-5 bg-brand rounded-sm" />

              {/* Video container */}
              {/* <Reveal> */}
                <div className="relative z-10 aspect-[4/5] w-full overflow-hidden bg-ink-soft shadow-md rounded-sm">
                  <AboutVideo
                    src={about.video.src}
                    poster={about.video.poster}
                  />
                </div>
              {/* </Reveal> */}
            </div>

            {/* RIGHT COLUMN: Text Content */}
            <div className="max-w-xl lg:max-w-none">
              <h2 className="font-serif text-4xl font-bold tracking-tight text-[#0a2856] sm:text-5xl">
                {about.title}
              </h2>

              <p className="mt-4 text-lg font-medium text-brand">
                {about.subtitle}
              </p>

              <div className="mt-6 space-y-6 text-base leading-relaxed text-muted">
                {about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10">
                <h3 className="font-serif text-2xl font-semibold text-surface">
                  {about.activities.title}
                </h3>

                <div className="mt-6 space-y-5">
                  {about.activities.items.map((activity, index) => (
                    <div key={index} className="border-l-2 border-brand pl-5">
                      <h4 className="font-semibold text-surface">
                        {activity.title}
                      </h4>

                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {activity.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clickable CTA (Chamfered corners) */}
              <div className="mt-10">
                <a
                  href={about.cta.href}
                  className="inline-flex items-center gap-2 bg-surface px-8 py-3.5 text-sm font-semibold text-ink shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-black rounded-tl-md rounded-tr-xl rounded-bl-xl rounded-br-none"
                >
                  {about.cta.text}
                  <i className="fas fa-download text-xs" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        {/* </Reveal> */}
      </div>
    </section>
  );
}
