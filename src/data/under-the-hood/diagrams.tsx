import type { ComponentType } from "react";
import type { DiagramId } from "./diagram-meta";
import { AeroDiagram } from "./diagrams-aero";
import { BoostDiagram } from "./diagrams-boost";
import { BrakeDiagram } from "./diagrams-brakes";
import { ChassisDiagram } from "./diagrams-chassis";
import { DrivetrainDiagram } from "./diagrams-drivetrain";
import { FourStrokeDiagram } from "./diagrams-four-stroke";
import { HomologationDiagram } from "./diagrams-homologation";
import { JdmTimelineDiagram } from "./diagrams-jdm";
import { RotaryDiagram } from "./diagrams-rotary";
import { TorquePowerDiagram } from "./diagrams-torque";

type DiagramProps = { id: DiagramId; alt: string };

const registry: Record<DiagramId, ComponentType<DiagramProps>> = {
  "four-stroke-cycle": FourStrokeDiagram,
  "torque-power-curve": TorquePowerDiagram,
  "turbo-vs-supercharger": BoostDiagram,
  "drivetrain-layouts": DrivetrainDiagram,
  "downforce-aero": AeroDiagram,
  "rotary-engine": RotaryDiagram,
  "homologation-flow": HomologationDiagram,
  "jdm-timeline": JdmTimelineDiagram,
  "chassis-structures": ChassisDiagram,
  "disc-brake-hydraulics": BrakeDiagram,
};

export function DiagramArt({ id, alt }: { id: DiagramId; alt?: string }) {
  const Component = registry[id];
  const label = alt || "";
  return <Component id={id} alt={label} />;
}
