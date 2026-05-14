export function Logo({ className = '', height = 32 }: { className?: string; height?: number }) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/ssyslogob.png"
      alt="SSYS"
      height={height}
      style={{ height, width: 'auto', display: 'block' }}
      className={`select-none ${className}`}
    />
  );
}
