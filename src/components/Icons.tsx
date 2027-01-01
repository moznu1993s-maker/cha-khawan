export function TeaCupIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M11 4.5C11 6 12.2 6.6 12.2 8.2C12.2 9.4 11.4 10 11 10.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M16.5 3.5C16.5 5.2 17.8 5.9 17.8 7.7C17.8 9 17 9.8 16.5 10.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M6.5 13H22.5V21C22.5 24.866 19.366 28 15.5 28H13.5C9.63401 28 6.5 24.866 6.5 21V13Z"
        fill="#f4b63d"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 15H24.2C26.0225 15 27.5 16.4775 27.5 18.3C27.5 20.1225 26.0225 21.6 24.2 21.6H22.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M7.5 16.5H21.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.35"
      />
    </svg>
  );
}

export function OrigamiBirdMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M21 5.5l-6.4 1.2L11 3l-1 7.6L3 13l5.7 1.8L7.2 21l5.1-5.1L18.5 14l-2.6-3.7L21 5.5z" />
    </svg>
  );
}
