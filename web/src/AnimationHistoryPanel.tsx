import { AetherIcon, HistoryPanel } from '@aether/ui';

import type { AnimationEdit } from "./edit-history";

export function AnimationHistoryPanel({ edits }: { edits: readonly AnimationEdit[] }) {
  return <HistoryPanel embedded entries={edits.map((edit, index) => ({ ...edit, icon: <AetherIcon name="history"/>, category: 'Character edits', current: index === edits.length - 1 }))}
    emptyMessage="Confirmed character edits will appear here during this session."/>;
}
