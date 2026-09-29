const main = {
  main_page_idle_animation: "/videos/main_page_idle_animation.webm",
};

const liveEvent = {
  live_event_background_animation: "/videos/live-event-background-animation.webm",
  live_event_side_banner_background_animation: "/videos/live-event-side-banner-background-video.webm"
}

const loading = {
  loading_animation: "/videos/loading_animation.webm",
};

const videos = { main, loading, liveEvent };

// Preload de videos do app
if (typeof window !== "undefined") {
  Object.values(videos).forEach((group) =>
    Object.values(group).forEach((src) => {
      const video = document.createElement("video");
      video.src = src;
      video.muted = true;
      video.preload = "auto";
      video.load();
    }),
  );
}

export default videos;
