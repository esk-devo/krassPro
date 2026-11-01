const baseProps = (size, props) => ({
  width: size,
  height: size,
  viewBox: '0 0 64 64',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
  ...props,
})

export function TowerCrane({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <line x1="20" y1="10" x2="20" y2="60" />
      <line x1="10" y1="60" x2="30" y2="60" />
      <line x1="20" y1="14" x2="54" y2="14" />
      <line x1="20" y1="14" x2="6" y2="22" />
      <line x1="44" y1="14" x2="44" y2="30" />
      <path d="M40 30 Q44 34 48 30" />
    </svg>
  )
}


export function Wheelbarrow({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="34" cy="50" r="6" />
      <line x1="34" y1="44" x2="34" y2="30" />
      <path d="M16 30 L22 22 L46 22 L52 30 Z" />
      <line x1="22" y1="22" x2="16" y2="16" />
      <line x1="46" y1="22" x2="52" y2="16" />
    </svg>
  )
}

export function DumpTruck({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="8" y="30" width="12" height="12" rx="1" />
      <path d="M20 26 L56 26 L52 42 L20 42 Z" />
      <circle cx="14" cy="46" r="4" />
      <circle cx="26" cy="46" r="4" />
      <circle cx="46" cy="46" r="4" />
    </svg>
  )
}

export function ConcreteMixer({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="8" y="30" width="12" height="12" rx="1" />
      <circle cx="38" cy="32" r="12" />
      <path d="M30 26 Q38 32 46 38" />
      <circle cx="14" cy="46" r="4" />
      <circle cx="28" cy="46" r="4" />
      <circle cx="48" cy="46" r="4" />
    </svg>
  )
}

export function BricksTrowel({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="14" y="34" width="16" height="8" rx="1" />
      <rect x="34" y="34" width="16" height="8" rx="1" />
      <rect x="24" y="24" width="16" height="8" rx="1" />
      <path d="M46 14 L56 20 L46 26 Z" />
      <line x1="46" y1="20" x2="38" y2="20" />
    </svg>
  )
}

export function WindowFrameHoisted({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <line x1="32" y1="6" x2="32" y2="16" />
      <circle cx="32" cy="6" r="3" />
      <rect x="18" y="16" width="28" height="34" rx="1" />
      <line x1="32" y1="16" x2="32" y2="50" />
      <line x1="18" y1="33" x2="46" y2="33" />
    </svg>
  )
}


export function Bulldozer({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="10" y="38" width="44" height="10" rx="2" />
      <rect x="22" y="26" width="20" height="12" rx="1" />
      <path d="M10 26 L18 38" />
      <path d="M10 30 L4 38 L10 40" />
      <circle cx="18" cy="52" r="4" />
      <circle cx="46" cy="52" r="4" />
    </svg>
  )
}

export function Jackhammer({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M26 12 L38 12 L40 20 L24 20 Z" />
      <rect x="28" y="20" width="8" height="22" rx="1" />
      <path d="M30 42 L34 42 L33 52 L31 52 Z" />
      <line x1="20" y1="24" x2="28" y2="28" />
    </svg>
  )
}

export function WorkerBust({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M20 20 Q32 8 44 20 L44 28 Q32 34 20 28 Z" />
      <path d="M18 20 Q32 6 46 20" />
      <path d="M16 58 Q16 38 32 36 Q48 38 48 58" />
    </svg>
  )
}

export function BuildingCrane({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <rect x="16" y="24" width="24" height="36" rx="1" />
      <line x1="16" y1="34" x2="40" y2="34" />
      <line x1="16" y1="44" x2="40" y2="44" />
      <line x1="28" y1="24" x2="28" y2="14" />
      <line x1="28" y1="14" x2="52" y2="14" />
      <line x1="44" y1="14" x2="44" y2="22" />
      <circle cx="44" cy="22" r="2" />
    </svg>
  )
}


export function WorkerDigging({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <circle cx="24" cy="16" r="4" />
      <line x1="24" y1="20" x2="24" y2="34" />
      <line x1="24" y1="24" x2="16" y2="30" />
      <line x1="24" y1="24" x2="32" y2="30" />
      <line x1="24" y1="34" x2="20" y2="50" />
      <line x1="24" y1="34" x2="28" y2="50" />
      <line x1="32" y1="30" x2="44" y2="46" />
      <path d="M44 46 L52 40 L50 52 Z" />
    </svg>
  )
}


export function TrafficCone({ size = 48, ...props }) {
  return (
    <svg {...baseProps(size, props)}>
      <path d="M22 56 L30 16 L34 16 L42 56 Z" />
      <line x1="24" y1="44" x2="40" y2="44" />
      <line x1="26" y1="32" x2="38" y2="32" />
      <line x1="16" y1="56" x2="48" y2="56" />
    </svg>
  )
}