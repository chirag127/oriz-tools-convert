// Kit link cards for the convert tools: title, one-line tagline, icon and arrow.
import type { LinkCardItem } from '@chirag127/oriz-shell/react';
import { ArrowLeftRightIcon, BinaryIcon, BracesIcon, FileCodeIcon, GlobeIcon, RulerIcon, SheetIcon } from 'lucide-react';
import { getTool, type ToolId, toolHref } from './tools';

const ICONS: Record<ToolId, LinkCardItem['icon']> = {
  data: BracesIcon,
  units: RulerIcon,
  'number-base': BinaryIcon,
  'time-zone': GlobeIcon,
  spreadsheet: SheetIcon,
  'markdown-html': FileCodeIcon,
};

export function toolCards(ids: readonly ToolId[]): LinkCardItem[] {
  return ids.map((id) => {
    const t = getTool(id);
    return { title: t.name, href: toolHref(id), description: t.tagline, icon: ICONS[id] ?? ArrowLeftRightIcon, arrow: true };
  });
}
