/*
  Lightning bolt SVG facetado — mesma técnica da StarFaceted mas em roxo metálico.
  Representa "power / construtor" para o FormBuilder.
  Faces claras no topo-esq, escuras no bot-dir.
  Luz de cima-esquerda.
*/
const FormItem = () => {
  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="bolt-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="rgba(30,0,80,0.65)" />
        </filter>
        <linearGradient id="boltHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(220,180,255,0.7)" />
          <stop offset="100%" stopColor="rgba(180,100,255,0.0)" />
        </linearGradient>
      </defs>

      <g filter="url(#bolt-shadow)">

        {/*
          Bolt shape: polígono em forma de raio.
          Pontos: topo-dir → meio-esq → meio-dir → bot-esq
          Dividido em faces com luz de cima-esq.

          Pontos do bolt:
          A: 62, 8   (topo direito)
          B: 28, 52  (meio esquerdo — recuo)
          C: 46, 48  (meio interno)
          D: 36, 92  (base esquerda)
          E: 72, 48  (meio direito)
          F: 54, 52  (meio interno direito)

          Faces:
          1. Topo (A → C → B): face mais iluminada
          2. Ombro direito (A → E → C): semi-iluminada
          3. Corpo esquerdo (B → C → F → D): face de sombra
          4. Corpo direito (C → E → F): sombra intermediária
          5. Cauda (D → F → E): mais escura
        */}

        {/* Face 1: topo — mais iluminada */}
        <polygon points="62,8 46,48 28,52"       fill="#c084fc" />

        {/* Face 2: ombro direito */}
        <polygon points="62,8 72,48 46,48"        fill="#a855f7" />

        {/* Face 3: corpo esquerdo */}
        <polygon points="28,52 46,48 54,52 36,92" fill="#7e22ce" />

        {/* Face 4: corpo direito */}
        <polygon points="46,48 72,48 54,52"       fill="#6d28d9" />

        {/* Face 5: cauda */}
        <polygon points="36,92 54,52 72,48"       fill="#4c1d95" />

        {/* Highlight especular na ponta do topo */}
        <polygon points="62,8 52,28 60,22"        fill="rgba(240,210,255,0.6)" />
        <polygon points="62,8 60,22 70,30"        fill="rgba(210,160,255,0.25)" />

        {/* Reflexo sutil na borda esquerda */}
        <polygon points="28,52 36,52 30,68"       fill="rgba(180,100,255,0.15)" />

      </g>
    </svg>
  );
};

export default FormItem;