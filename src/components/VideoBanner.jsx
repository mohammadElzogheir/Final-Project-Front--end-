import React from "react";


export default function VideoBanner({
  image = "https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1600&auto=format&fit=crop",
  videoUrl = "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  caption = "Watch how learning with us works",
}) {
  return (
    <section className="py-4">
      <div className="container">
        <div className="position-relative rounded-4 overflow-hidden shadow-sm">
          <img
            src={image}
            alt="Promo video banner"
            className="img-fluid w-100 video-banner-img"
            loading="lazy"
          />
          <a
            href={videoUrl}
            target="_blank"
            rel="noreferrer"
            className="video-play-btn"
            aria-label="Play video"
            title={caption}
          >
            ▶
          </a>
        </div>
        <p className="text-center text-muted mt-2">{caption}</p>
      </div>
    </section>
  );
}
