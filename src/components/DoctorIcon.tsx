interface DoctorIconProps {
  className?: string;
  size?: number;
}

/** Custom white-pink-red female doctor/nurse portrait emblem. */
export function DoctorIcon({ className = '', size = 44 }: DoctorIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Soft rose circular frame */}
      <circle cx="40" cy="40" r="38" fill="#FFF0F4" stroke="#FEC2D2" strokeWidth="2.5" />
      <circle cx="40" cy="40" r="32" fill="#FFE4EC" opacity="0.6" />

      {/* Back hair (warm chestnut-burgundy) */}
      <path
        d="M23 36C23 23 30.5 16 40 16C49.5 16 57 23 57 36V48C57 52 53.5 54 50 54H30C26.5 54 23 52 23 48V36Z"
        fill="#6B3442"
      />

      {/* White doctor coat shoulders */}
      <path
        d="M17 70C18.5 58 27 52 40 52C53 52 61.5 58 63 70C57.5 74.8 49.2 77.5 40 77.5C30.8 77.5 22.5 74.8 17 70Z"
        fill="#FFFFFF"
        stroke="#E8BCC9"
        strokeWidth="1.5"
      />

      {/* Soft pink scrubs V-neck */}
      <path
        d="M32 52.5L40 66L48 52.5C45.5 51.8 42.8 51.5 40 51.5C37.2 51.5 34.5 51.8 32 52.5Z"
        fill="#FDA4AF"
      />

      {/* Coat lapels */}
      <path d="M32 52.5L26 60L36 69L40 66L32 52.5Z" fill="#FFF5F7" stroke="#E8BCC9" strokeWidth="1" />
      <path d="M48 52.5L54 60L44 69L40 66L48 52.5Z" fill="#FFF5F7" stroke="#E8BCC9" strokeWidth="1" />

      {/* Crimson heart pocket emblem */}
      <path
        d="M50.5 64C50.5 62.6 51.6 61.5 53 61.5C53.8 61.5 54.5 61.9 55 62.6C55.5 61.9 56.2 61.5 57 61.5C58.4 61.5 59.5 62.6 59.5 64C59.5 66.2 55 68.8 55 68.8C55 68.8 50.5 66.2 50.5 64Z"
        fill="#E11D48"
      />

      {/* Neck */}
      <rect x="35.5" y="45" width="9" height="9" rx="4" fill="#FAD7CB" />

      {/* Face */}
      <ellipse cx="40" cy="35.5" rx="12.5" ry="13.5" fill="#FDE1D7" />

      {/* Soft rosy cheeks */}
      <ellipse cx="32.5" cy="38.5" rx="2.6" ry="1.5" fill="#F9A8B8" opacity="0.65" />
      <ellipse cx="47.5" cy="38.5" rx="2.6" ry="1.5" fill="#F9A8B8" opacity="0.65" />

      {/* Side hair bangs */}
      <path
        d="M27.5 34C28.5 25.5 34 21 40 21C45 21 49.5 23.5 52 29C48.5 28 45 27.5 41.5 25.5C38 28.5 32.5 30 27.5 34Z"
        fill="#6B3442"
      />

      {/* Doctor headband / subtle white nurse cap accent with red cross */}
      <path
        d="M29 19.5C29 14.8 33.8 12.5 40 12.5C46.2 12.5 51 14.8 51 19.5L49 23.5C46.2 22.3 43.2 21.8 40 21.8C36.8 21.8 33.8 22.3 31 23.5L29 19.5Z"
        fill="#FFFFFF"
        stroke="#E8BCC9"
        strokeWidth="1.3"
      />
      <rect x="38.6" y="14.7" width="2.8" height="6" rx="0.8" fill="#E11D48" />
      <rect x="37" y="16.3" width="6" height="2.8" rx="0.8" fill="#E11D48" />

      {/* Eyes */}
      <circle cx="35.3" cy="35" r="1.7" fill="#3B1D26" />
      <circle cx="44.7" cy="35" r="1.7" fill="#3B1D26" />
      <circle cx="35.9" cy="34.4" r="0.6" fill="#FFFFFF" />
      <circle cx="45.3" cy="34.4" r="0.6" fill="#FFFFFF" />

      {/* Friendly smile */}
      <path
        d="M36 40.5C37.2 42.3 42.8 42.3 44 40.5"
        stroke="#BE123C"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Stethoscope around neck */}
      <path
        d="M31.5 51C30.5 56 32.5 61.5 36.5 62.5C38 62.9 39.5 63.5 39.5 66"
        stroke="#9F1239"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M48.5 51C49.5 56 47.5 61.5 43.5 62.5C41.5 63 39.5 63.5 39.5 66"
        stroke="#9F1239"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="39.5" cy="67.5" r="3.2" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2" />
      <circle cx="39.5" cy="67.5" r="1.1" fill="#E11D48" />
    </svg>
  );
}
