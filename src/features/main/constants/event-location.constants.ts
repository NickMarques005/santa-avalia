import { TransportMode } from "../types/local-event.types";
import { LuBike, LuBus, LuCar, LuFootprints } from "react-icons/lu";

export const TRANSPORT_MODES: TransportMode[] = [
  {
    label: "Dirigindo",
    icon: LuCar,
    directionFlag: "d",
  },
  {
    label: "Transporte público",
    icon: LuBus,
    directionFlag: "r",
  },
  {
    label: "Ciclismo",
    icon: LuBike,
    directionFlag: "b",
  },
  {
    label: "Caminhada",
    icon: LuFootprints,
    directionFlag: "w",
  },
];
