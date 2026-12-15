// Mão "agarrando" com o miolo branco, como o cursor do sistema. Os traços são
// os do LuGrab (Lucide), que são abertos e não preenchem; a silhueta branca
// por baixo é a união dos dedos (cápsulas) com a palma
const STROKES = [
  "M18 11.5V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4",
  "M14 10V8a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2",
  "M10 9.9V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5",
  "M6 14a2 2 0 0 0-2-2a2 2 0 0 0-2 2",
  "M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0",
];

const GrabCursor = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} strokeLinecap="round" strokeLinejoin="round">
    <g fill="#ffffff">
      <rect x="6" y="7" width="4" height="9" rx="2" />
      <rect x="10" y="6" width="4" height="9" rx="2" />
      <rect x="14" y="7" width="4" height="8" rx="2" />
      <path d="M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0z" />
      <rect x="6" y="11" width="13" height="5" />
    </g>
    <g fill="none" stroke="currentColor" strokeWidth={2}>
      {STROKES.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>
  </svg>
);

export default GrabCursor;
