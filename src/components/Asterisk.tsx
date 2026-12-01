type Props = {
  className?: string;
  size?: number | string;
};

/** Five-petal ostrel mark. */
export function Asterisk({ className, size = "1em" }: Props) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="currentColor" transform="translate(12 12)">
        <ellipse cx="0" cy="-5.1" rx="2.15" ry="4.35" />
        <ellipse cx="0" cy="-5.1" rx="2.15" ry="4.35" transform="rotate(72)" />
        <ellipse cx="0" cy="-5.1" rx="2.15" ry="4.35" transform="rotate(144)" />
        <ellipse cx="0" cy="-5.1" rx="2.15" ry="4.35" transform="rotate(216)" />
        <ellipse cx="0" cy="-5.1" rx="2.15" ry="4.35" transform="rotate(288)" />
      </g>
    </svg>
  );
}
