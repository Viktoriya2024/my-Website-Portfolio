import {
  Laptop,
  Sparkles,
  ChartColumn,
  Bot,
  ShoppingBag,
  Headset,
  Euro,
  MessagesSquare,
  Fingerprint,
  Cpu,
  Smartphone,
  Languages,
  Unlock,
  LifeBuoy,
} from "lucide-react";

// Maps config icon names to Lucide outline icons, so data files stay plain JS.
const icons = {
  laptop: Laptop,
  sparkles: Sparkles,
  chart: ChartColumn,
  bot: Bot,
  cart: ShoppingBag,
  support: Headset,
  euro: Euro,
  chat: MessagesSquare,
  fingerprint: Fingerprint,
  cpu: Cpu,
  phone: Smartphone,
  languages: Languages,
  unlock: Unlock,
  lifebuoy: LifeBuoy,
};

export default function Icon({ name, size = 22, strokeWidth = 1.75, ...rest }) {
  const Component = icons[name];
  if (!Component) return null;
  return <Component size={size} strokeWidth={strokeWidth} aria-hidden="true" focusable="false" {...rest} />;
}
