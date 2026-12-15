// Seta de cursor de quem está no form, na cor da pessoa (currentColor) com
// contorno branco: ponta em cima à esquerda e o lado de baixo curvo
const PresenceCursor = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="116 167 284 284" aria-hidden>
    <path
      d="M128 179L388 199C310 245 268 268 245 390Z"
      fill="currentColor"
      stroke="#ffffff"
      strokeWidth="18"
      strokeLinejoin="round"
    />
  </svg>
);

export default PresenceCursor;
