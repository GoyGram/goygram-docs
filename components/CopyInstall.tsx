'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export function CopyInstall({ command }: { command: string }) {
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
        <button type="button" onClick={copy} aria-label="Copy install command" title="Copy install command">
          {status === 'copied' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
        </button>
      </div>
      <span className="sr-only" role="status">
        {status === 'copied' ? 'Install command copied.' : status === 'failed' ? 'Could not copy. You can select the command to copy it.' : ''}
      </span>
    </div>
  );
}
