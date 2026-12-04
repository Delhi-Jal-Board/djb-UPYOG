import React, { useState } from "react";
import { useTranslation } from "react-i18next";

const extractVideoId = (url) => {
  if (!url) return "";
  if (url.includes("youtu.be/")) {
    const parts = url.split("youtu.be/");
    if (parts[1]) {
      return parts[1].split("?")[0];
    }
  }
  if (url.includes("v=")) {
    const parts = url.split("v=");
    if (parts[1]) {
      return parts[1].split("&")[0];
    }
  }
  if (url.includes("youtube.com/embed/")) {
    const parts = url.split("youtube.com/embed/");
    if (parts[1]) {
      return parts[1].split("?")[0];
    }
  }
  return "";
};

const LatestVideos = ({ videos = [], playlistUrl }) => {
  const { t } = useTranslation();
  const [activeVideos, setActiveVideos] = useState({});

  return (
    <section className="videos-section">
      <h2 className="videos-title">{t("Latest Videos")}</h2>

      <div className="videos-wrapper">
        {videos.map((video, index) => {
          const videoId = extractVideoId(video.url);
          const videoTitle = t(video.title);
          const isPlaying = Boolean(activeVideos[index]);

          return (
            <div className="video-card" key={index}>
              {isPlaying && videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
                  title={videoTitle}
                  allow="autoplay; encrypted-media; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <button
                  type="button"
                  aria-label={`Play video: ${videoTitle}`}
                  onClick={() => setActiveVideos((prev) => ({ ...prev, [index]: true }))}
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "280px",
                    padding: 0,
                    border: "none",
                    borderRadius: "12px",
                    overflow: "hidden",
                    cursor: "pointer",
                    display: "block",
                    background: "#000",
                  }}
                >
                  <img
                    src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
                    alt={videoTitle}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                    }}
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      width: "68px",
                      height: "48px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="68" height="48" viewBox="0 0 68 48">
                      <path
                        d="M66.52 7.74c-.78-2.93-2.49-5.41-5.42-6.19C55.79.13 34 0 34 0S12.21.13 6.9 1.55C3.97 2.33 2.27 4.81 1.48 7.74.06 13.05 0 24 0 24s.06 10.95 1.48 16.26c.78 2.93 2.49 5.41 5.42 6.19C12.21 47.87 34 48 34 48s21.79-.13 27.1-1.55c2.93-.78 4.64-3.26 5.42-6.19C67.94 34.95 68 24 68 24s-.06-10.95-1.48-16.26z"
                        fill="#ff0000"
                        fillOpacity="0.9"
                      />
                      <path d="M45 24L27 14v20" fill="#fff" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {playlistUrl && (
        <a
          href={playlistUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="playlist-btn"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            style={{ flexShrink: 0 }}
          >
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
          </svg>
          {t("View Full Playlist")}
        </a>
      )}
    </section>
  );
};

export default LatestVideos;
