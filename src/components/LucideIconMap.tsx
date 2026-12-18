import {
  Sprout,
  Trees,
  Waves,
  Droplets,
  Scissors,
  Compass,
  Flower2,
  Gift,
  Package,
  Leaf,
  FlaskConical,
  Layers,
  ShoppingBag,
  Wrench,
  Warehouse,
} from "lucide-react";

interface LucideIconMapProps {
  name: string;
  className?: string;
}

export function LucideIconMap({ name, className = "w-5 h-5" }: LucideIconMapProps) {
  switch (name) {
    case "Sprout":
      return <Sprout className={className} aria-hidden="true" />;
    case "Trees":
      return <Trees className={className} aria-hidden="true" />;
    case "Waves":
      return <Waves className={className} aria-hidden="true" />;
    case "Droplets":
      return <Droplets className={className} aria-hidden="true" />;
    case "Scissors":
      return <Scissors className={className} aria-hidden="true" />;
    case "Compass":
      return <Compass className={className} aria-hidden="true" />;
    case "Flower2":
      return <Flower2 className={className} aria-hidden="true" />;
    case "Gift":
      return <Gift className={className} aria-hidden="true" />;
    case "Package":
      return <Package className={className} aria-hidden="true" />;
    case "Leaf":
      return <Leaf className={className} aria-hidden="true" />;
    case "FlaskConical":
      return <FlaskConical className={className} aria-hidden="true" />;
    case "Layers":
      return <Layers className={className} aria-hidden="true" />;
    case "ShoppingBag":
      return <ShoppingBag className={className} aria-hidden="true" />;
    case "Wrench":
      return <Wrench className={className} aria-hidden="true" />;
    case "Warehouse":
      return <Warehouse className={className} aria-hidden="true" />;
    default:
      return <Leaf className={className} aria-hidden="true" />;
  }
}
