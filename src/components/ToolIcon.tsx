import React from 'react';
import {
  ArrowUpRight,
  BadgePercent,
  BarChart3,
  Barcode,
  Clock,
  FileCheck2,
  FileText,
  Landmark,
  Percent,
  PieChart,
  QrCode,
  Scale,
  Sparkles,
  Tag,
  TrendingUp,
  Users,
  Wallet,
  Waves,
} from 'lucide-react';
import { ToolDefinition } from '../data/tools';

interface ToolIconProps {
  name: ToolDefinition['iconName'];
  className?: string;
}

const ICON_MAP = {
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
};

export const ToolIcon: React.FC<ToolIconProps> = ({ name, className = 'w-5 h-5' }) => {
  const Icon = ICON_MAP[name] || Percent;
  return <Icon className={className} aria-hidden="true" />;
};
