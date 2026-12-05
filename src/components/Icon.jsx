import {
  Wine,
  Pill,
  Brain,
  Droplets,
  Syringe,
  Activity,
  Leaf,
  FlaskConical,
  ShieldPlus,
  Stethoscope,
  Flower2,
  Handshake,
  Users,
} from "lucide-react";

import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const map = {
  wine: Wine,
  pill: Pill,
  brain: Brain,
  droplets: Droplets,
  syringe: Syringe,
  activity: Activity,
  leaf: Leaf,
  flask: FlaskConical,
  shield: ShieldPlus,
  stethoscope: Stethoscope,
  flower: Flower2,
  handshake: Handshake,
  users: Users,

  facebook: FaFacebookF,
  instagram: FaInstagram,
  youtube: FaYoutube,
};

export default function Icon({ name, size = 24, ...rest }) {
  const C = map[name] || Leaf;

  return <C size={size} strokeWidth={1.5} aria-hidden="true" {...rest} />;
}
