import {
  Award,
  Briefcase,
  CalendarCheck,
  Eye,
  FileText,
  Flower2,
  Gem,
  Heart,
  HeartHandshake,
  LayoutGrid,
  MessageSquareText,
  Palette,
  PartyPopper,
  ReceiptIndianRupee,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Users,
  UtensilsCrossed,
  Workflow,
} from 'lucide-react';

/**
 * Data files reference icons by name (so they stay serialisable for the API).
 * Add new icons here when a data file needs them.
 */
const registry = {
  Award,
  Briefcase,
  CalendarCheck,
  Eye,
  FileText,
  Flower2,
  Gem,
  Heart,
  HeartHandshake,
  LayoutGrid,
  MessageSquareText,
  Palette,
  PartyPopper,
  ReceiptIndianRupee,
  SlidersHorizontal,
  Smile,
  Sparkles,
  Users,
  UtensilsCrossed,
  Workflow,
};

export function getIcon(name) {
  return registry[name] || Sparkles;
}
