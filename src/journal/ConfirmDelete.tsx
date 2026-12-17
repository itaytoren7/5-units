import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '../components/ui';

/** Two steps, like "reset" in Settings: "delete" becomes "yes, delete" / "cancel". No window.confirm. */
export function ConfirmDelete({ onConfirm, size = 'sm' }: { onConfirm: () => void; size?: 'sm' | 'md' }) {
  const [asking, setAsking] = useState(false);
  return asking ? (
    <span className="inline-flex gap-2">
      <Button size={size} variant="danger" onClick={onConfirm}>
        כן, למחוק
      </Button>
      <Button size={size} variant="ghost" onClick={() => setAsking(false)}>
        ביטול
      </Button>
    </span>
  ) : (
    <Button size={size} variant="ghost" icon={<Trash2 size={15} />} onClick={() => setAsking(true)}>
      מחיקה
    </Button>
  );
}
