import L from "leaflet";

export const DEFAULT_MARKER_COLOR = "#e53935";

// O PNG padrão do Leaflet é fixo (azul) e não aceita cor — por isso o pin é
// um SVG inline num divIcon, onde o fill vem direto da prop.
export const createMarkerIcon = (color: string) => {
  // a cor vem por prop e entra num atributo HTML: remove qualquer caractere
  // fora do que hex/rgb()/hsl()/var() precisam, pra não quebrar o atributo.
  const safeColor = color.replace(/[^#\w\s(),.%-]/g, "");

  return L.divIcon({
    className: "",
    html: `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="42" viewBox="0 0 30 42" style="display:block;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.35))"><path d="M15 1C7.3 1 1 7.3 1 15c0 10.5 14 26 14 26s14-15.5 14-26C29 7.3 22.7 1 15 1z" fill="${safeColor}" stroke="rgba(0,0,0,0.28)" stroke-width="1"/><circle cx="15" cy="15" r="5.5" fill="#fff"/></svg>`,
    iconSize: [30, 42],
    iconAnchor: [15, 41],
    popupAnchor: [0, -38],
  });
};
