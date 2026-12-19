import React from 'react';
import {
  ArrowUpRight,
  BadgePercent,
  BarChart3,
  Barcode,
  Building2,
  Clock,
  FileCheck2,
  FileText,
  Grid2x2,
  Handshake,
  Landmark,
  Megaphone,
  Package,
  Percent,
  PieChart,
  QrCode,
  Receipt,
  Repeat,
  Rocket,
  Scale,
  ShoppingBag,
  Sparkles,
  Tag,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Waves,
} from 'lucide-react';
import { ToolIconName } from '../data/toolTypes';

interface ToolIconProps {
  name: ToolIconName;
  className?: string;
}

const ICON_MAP: Record<ToolIconName, React.ComponentType<{ className?: string }>> = {
  Percent,
  TrendingUp,
  Scale,
  Tag,
  ArrowUpRight,
  BadgePercent,
  Waves,
  Landmark,
  BarChart3,
  PieChart,
  Users,
  Clock,
  FileText,
  FileCheck2,
  Sparkles,
  Barcode,
  QrCode,
  Wallet,
  Rocket,
  Target,
  Receipt,
  Handshake,
  Megaphone,
  Repeat,
  Package,
  ShoppingBag,
  Building2,
  Grid2x2,
};

export const ToolIcon: React.FC<ToolIconProps> = ({ name, className = 'w-5 h-5' }) => {
  const Icon = ICON_MAP[name] || Percent;
  return <Icon className={className} aria-hidden="true" />;
};
