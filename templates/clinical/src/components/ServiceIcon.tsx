import {
  Activity,
  AlertCircle,
  AlignCenter,
  Anchor,
  Baby,
  Clock,
  Crown,
  Feather,
  Gem,
  HeartPulse,
  Link2,
  Moon,
  Scan,
  ShieldCheck,
  Smile,
  Sparkle,
  Sparkles,
  Stethoscope,
  Sun,
  Wand2,
  type LucideIcon,
} from "lucide-react";

/** Maps the `iconName` stored in service content to a tree-shaken lucide icon. */
const icons: Record<string, LucideIcon> = {
  Activity,
  AlertCircle,
  AlignCenter,
  Anchor,
  Baby,
  Clock,
  Crown,
  Feather,
  Gem,
  HeartPulse,
  Link2,
  Moon,
  Scan,
  ShieldCheck,
  Smile,
  Sparkle,
  Sparkles,
  Stethoscope,
  Sun,
  Wand2,
};

export function ServiceIcon({
  name,
  className = "h-6 w-6",
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? Smile;
  return <Icon className={className} aria-hidden="true" />;
}
