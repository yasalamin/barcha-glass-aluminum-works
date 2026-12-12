import {useId} from 'react';

export function InstagramColorIcon({className = 'w-6 h-6'}: {className?: string}) {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradId})`} />
      <rect x="6" y="6" width="12" height="12" rx="3.5" stroke="#FFFFFF" strokeWidth="1.75" />
      <circle cx="12" cy="12" r="2.8" stroke="#FFFFFF" strokeWidth="1.75" />
      <circle cx="15.8" cy="8.2" r="0.95" fill="#FFFFFF" />
    </svg>
  );
}

export function FacebookColorIcon({className = 'w-6 h-6'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="#1877F2" />
      <path
        d="M15.4 12.8l.45-2.9h-2.78V8.02c0-.8.39-1.58 1.64-1.58H16V3.97s-1.15-.2-2.25-.2c-2.3 0-3.8 1.39-3.8 3.91V9.9H7.4v2.9h2.55V22h3.12v-9.2h2.33z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
