import type { Table } from './data/tables'

const drawings: Record<Table['shape'], React.ReactNode> = {
  dining: (
    <>
      <rect x="20" y="42" width="160" height="12" rx="3" />
      <path d="M32 54h10l-3 54h-6zM158 54h10l-1 54h-6z" />
    </>
  ),
  desk: (
    <>
      <rect x="28" y="40" width="144" height="10" rx="2" />
      <rect x="116" y="50" width="48" height="22" rx="2" opacity="0.75" />
      <path d="M36 50h6v58h-6zM158 72h6v36h-6z" />
      <circle cx="140" cy="61" r="3" fill="#fff" />
    </>
  ),
  coffee: (
    <>
      <rect x="26" y="62" width="148" height="12" rx="6" />
      <rect x="40" y="90" width="120" height="6" rx="2" opacity="0.75" />
      <path d="M40 74h8v34h-8zM152 74h8v34h-8z" />
    </>
  ),
  round: (
    <>
      <ellipse cx="100" cy="46" rx="68" ry="11" />
      <path d="M94 55h12v46H94zM64 108c8-10 64-10 72 0z" />
    </>
  ),
  console: (
    <>
      <rect x="34" y="34" width="132" height="9" rx="2" />
      <path d="M42 43h5l-5 65h-4zM153 43h5l4 65h-4z" />
      <rect x="45" y="82" width="110" height="4" opacity="0.75" />
    </>
  ),
}

export default function TableImage({ table }: { table: Table }) {
  return (
    <svg viewBox="0 0 200 130" fill={table.color} aria-hidden="true">
      <ellipse cx="100" cy="109" rx="82" ry="5" fill="#000" opacity="0.08" />
      {drawings[table.shape]}
    </svg>
  )
}
