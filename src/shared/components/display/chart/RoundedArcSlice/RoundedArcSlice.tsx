import { PieSectorDataItem } from "recharts/types/polar/Pie";

const ROUNDING_ANGLE = 0.12;

const RoundedArcSlice = (props: PieSectorDataItem) => {
  const {
    cx = 0,
    cy = 0,
    innerRadius = 0,
    outerRadius = 0,
    startAngle = 0,
    endAngle = 0,
    fill,
  } = props;

  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const startRad = toRad(startAngle);
  const endRad = toRad(endAngle);

  const midR = (innerRadius + outerRadius) / 2;
  const halfThick = (outerRadius - innerRadius) / 2;

  // Ponto central da extremidade final para calcular o cap arredondado
  const capX = cx + midR * Math.cos(endRad);
  const capY = cy - midR * Math.sin(endRad);

  const p = (r: number, rad: number) => ({
    x: cx + r * Math.cos(rad),
    y: cy - r * Math.sin(rad),
  });

  const outerStart = p(outerRadius, startRad);
  const outerEnd = p(outerRadius, endRad);
  const innerStart = p(innerRadius, startRad);
  const innerEnd = p(innerRadius, endRad);

  const large = Math.abs(startAngle - endAngle) > 180 ? 1 : 0;
  const sweep = endAngle < startAngle ? 1 : 0; // sentido do arco

  const d = [
    // Início (extremidade sem arredondamento)
    `M ${innerStart.x} ${innerStart.y}`,
    `L ${outerStart.x} ${outerStart.y}`,
    // Arco externo
    `A ${outerRadius} ${outerRadius} 0 ${large} ${sweep} ${outerEnd.x} ${outerEnd.y}`,
    // Cap arredondado na extremidade final (semicírculo)
    `A ${halfThick} ${halfThick} 0 0 ${sweep === 1 ? 0 : 1} ${innerEnd.x} ${innerEnd.y}`,
    // Arco interno (volta)
    `A ${innerRadius} ${innerRadius} 0 ${large} ${sweep === 1 ? 0 : 1} ${innerStart.x} ${innerStart.y}`,
    "Z",
  ].join(" ");

  return <path d={d} fill={fill} style={{ outline: "none" }} />;
};

export default RoundedArcSlice;