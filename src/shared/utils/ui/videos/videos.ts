const IK_VIDEOS = "https://ik.imagekit.io/ogsugi6fx/santa-avalia/videos";

// Vídeos com fundo transparente usam `tr=orig-true`: sem isso o ImageKit entrega um MP4
// (H.264), que não tem canal alfa, e o fundo vira preto. Os demais seguem o MP4 otimizado.
const main = {
  main_page_idle_animation: `${IK_VIDEOS}/main_page_idle_animation.webm?tr=orig-true&updatedAt=1796001038830`,
};

const liveEvent = {
  live_event_background_animation: `${IK_VIDEOS}/live-event-background-animation.webm/ik-video.mp4?updatedAt=1796001042038`,
  live_event_side_banner_background_animation: `${IK_VIDEOS}/live-event-side-banner-background-video.webm/ik-video.mp4?updatedAt=1795999047730`,
};

const loading = {
  loading_animation: `${IK_VIDEOS}/loading_animation.webm?tr=orig-true&updatedAt=1795999048484`,
};

// Cada vídeo carrega só quando a tela que o usa abre (a WaitPage faz o próprio preload).
const videos = { main, loading, liveEvent };

export default videos;
