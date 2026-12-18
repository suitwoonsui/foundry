'use client';

import type { AdminStyles } from '../types';

export function CopyableAddress(props: { value: string; styles: AdminStyles }) {
  const { value, styles } = props;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // ignore
    }
  };

  return (
    <span
      onClick={copy}
      style={{
        display: 'inline-block',
        padding: '0.2rem 0.5rem',
        borderRadius: 6,
        background: styles.bgTertiary,
        border: `1px solid ${styles.border}`,
        cursor: 'pointer',
        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
        fontSize: 12,
      }}
      title="Click to copy"
    >
      {value}
    </span>
  );
}

