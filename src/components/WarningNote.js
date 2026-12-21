import React from 'react';
import { AlertTriangle } from 'lucide-react';

// The photosensitivity warning shown next to the Fix tool's start button.
const WarningNote = ({ className = '' }) => (
  <div
    role="note"
    className={`flex items-start gap-3 rounded-2xl border border-warn-line bg-warn-bg px-[18px] py-3.5 text-sm text-warn-fg ${className}`}
  >
    <AlertTriangle aria-hidden="true" className="mt-0.5 h-[18px] w-[18px] flex-none text-warn-icon" />
    <p>
      <strong className="font-semibold text-white">Warning: Flashing content.</strong> This tool displays rapidly flashing
      colors and random pixel patterns. Do not use if you are sensitive to flashing lights or have photosensitive
      epilepsy.
    </p>
  </div>
);

export default WarningNote;
