const StarFaceted = () => {
  const C = { x: 50, y: 52 };

  const P = [
    { x: 50.00, y:  8.00 },
    { x: 93.04, y: 38.39 },
    { x: 75.88, y: 87.60 },
    { x: 24.12, y: 87.60 },
    { x:  6.96, y: 38.39 },
  ];

  const V = [
    { x: 60.59, y: 37.44 },
    { x: 67.12, y: 57.56 },
    { x: 50.00, y: 70.00 },
    { x: 32.88, y: 57.56 },
    { x: 39.41, y: 37.44 },
  ];

  const Cm = V.map(v => ({ x: (v.x + C.x) / 2, y: (v.y + C.y) / 2 }));
  const Kr = P.map(p => ({ x: (p.x + C.x) / 2, y: (p.y + C.y) / 2 }));

  const pt = (p) => `${p.x},${p.y}`;
  const poly = (...pts) => pts.map(pt).join(' ');

  // Luz de CIMA-ESQUERDA — vermelho metálico escuro
  const clearColors = [
    '#e03535',  // P0 topo — máxima luz
    '#b01520',  // P1 TR
    '#ab1720',  // P2 BR
    '#6e000a',  // P3 BL
    '#cc2828',  // P4 TL — segunda mais iluminada
  ];

  const darkColors = [
    '#a01818',  // P0 topo escura
    '#780010',  // P1 TR escura
    '#4a0005',  // P2 BR escura — mais escura de todas
    '#a82029',  // P3 BL escura
    '#880010',  // P4 TL escura
  ];

  return (
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="star-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="rgba(80,0,10,0.55)" />
        </filter>
      </defs>

      <g filter="url(#star-shadow)">
        {[0, 1, 2, 3, 4].map(n => {
          const prev = (n + 4) % 5;
          return (
            <g key={n}>
              {/* Face CLARA — pentágono esquerdo da crista */}
              <polygon
                points={poly(P[n], V[prev], Cm[prev], C, Kr[n])}
                fill={clearColors[n]}
              />
              {/* Face ESCURA — pentágono direito da crista */}
              <polygon
                points={poly(P[n], Kr[n], C, Cm[n], V[n])}
                fill={darkColors[n]}
              />
            </g>
          );
        })}

        {/* Highlight especular ponta topo */}
        <polygon
          points={poly(P[0], { x: 43, y: 25 }, Kr[0])}
          fill="rgba(255,180,180,0.5)"
        />
      </g>
    </svg>
  );
};

export default StarFaceted;