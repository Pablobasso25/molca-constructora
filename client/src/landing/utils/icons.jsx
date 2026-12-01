import {
  Maximize,
  Home,
  Layers,
  MapPin,
  Store,
  Warehouse,
  Car,
  BedDouble,
  Sprout,
  Sun,
  KeyRound,
  CircleDollarSign,
  Pickaxe,
  TreeDeciduous,
  Sofa,
  Utensils,
  Bath,
  Flame,
  Droplets,
  SunSnow,
  FlameKindling,
  WashingMachine,
  Armchair,
  CloudSun,
  Coffee,
  Clock,
} from "lucide-react";

// Iconos de las stats del hero de cada proyecto (Projects.jsx)
const statIconMap = {
  Maximize: <Maximize size={24} strokeWidth={1.5} />,
  Home: <Home size={24} strokeWidth={1.5} />,
  Layers: <Layers size={24} strokeWidth={1.5} />,
  MapPin: <MapPin size={24} strokeWidth={1.5} />,
  Store: <Store size={24} strokeWidth={1.5} />,
  Warehouse: <Warehouse size={24} strokeWidth={1.5} />,
  Car: <Car size={24} strokeWidth={1.5} />,
  BedDouble: <BedDouble size={24} strokeWidth={1.5} />,
  Sprout: <Sprout size={24} strokeWidth={1.5} />,
  Sun: <Sun size={24} strokeWidth={1.5} />,
  KeyRound: <KeyRound size={24} strokeWidth={1.5} />,
  CircleDollarSign: <CircleDollarSign size={24} strokeWidth={1.5} />,
  Pickaxe: <Pickaxe size={24} strokeWidth={1.5} />,
  TreeDeciduous: <TreeDeciduous size={24} strokeWidth={1.5} />,
};

export const getStatIcon = (name) => statIconMap[name] || statIconMap.Maximize;

// Iconos de ambientes/distribución (Plans.jsx features[])
const featureIconMap = {
  Sofa: <Sofa size={16} />,
  Utensils: <Utensils size={16} />,
  BedDouble: <BedDouble size={16} />,
  Bath: <Bath size={16} />,
  Flame: <Flame size={16} />,
  Droplets: <Droplets size={16} />,
  Sun: <Sun size={16} />,
  Car: <Car size={16} />,
  SunSnow: <SunSnow size={16} />,
  FlameKindling: <FlameKindling size={16} />,
  WashingMachine: <WashingMachine size={16} />,
  Warehouse: <Warehouse size={16} />,
  Sprout: <Sprout size={16} />,
  Armchair: <Armchair size={16} />,
  Storefront: <Store size={16} />,
  CloudSun: <CloudSun size={16} />,
  Coffee: <Coffee size={16} />,
};

export const getFeatureIcon = (name) => featureIconMap[name] || null;

// Iconos de los puntos de cercanía (Location.jsx points[])
const pointIconMap = {
  MapPin: <MapPin size={18} />,
  Clock: <Clock size={18} />,
  Car: <Car size={18} />,
};

export const getPointIcon = (name) => pointIconMap[name] || pointIconMap.MapPin;

// Iconos de las cards inferiores flip-3D (GpsView / Gs01View)
const bottomCardIconMap = {
  Store: <Store size={28} />,
  Warehouse: <Warehouse size={28} />,
  Maximize: <Maximize size={28} />,
};

// El default es una URL de imagen de logo (no un icono de lucide)
export const getBottomCardIcon = (iconName) =>
  bottomCardIconMap[iconName] || (
    <img
      src={iconName}
      alt="icono"
      style={{ width: "40px", height: "40px", objectFit: "contain" }}
    />
  );