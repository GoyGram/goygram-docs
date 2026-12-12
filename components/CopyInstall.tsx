'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

type Labels = { copy: string; copied: string; failed: string };

export function CopyInstall({ command, labels }: { command: string; labels: Labels }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <div className="install">
      <div className="install-row">
        <span aria-hidden="true">$</span><code>{command}</code>
        <button type="button" onClick={copy} aria-label={labels.copy} title={labels.copy}>
          {status === 'copied' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
        </button>
      </div>
      <span className="sr-only" role="status">
        {status === 'copied' ? labels.copied : status === 'failed' ? labels.failed : ''}
      </span>
    </div>
  );
}
