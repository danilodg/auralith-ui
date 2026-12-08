/** Geometry and colors of the Auralith UI mark (showcase-only). */
export const AURALITH_MARK_COLORS = {
  dark: ['#6fe0ff', '#687eff', '#8b66ff'],
  light: ['#0ba7dc', '#5a6ff5', '#7f58f2'],
} as const

export const A_PATH = 'M51.5 52 L32 13.5 L12.5 52'
export const LOOP_PATH = 'M12.5 52 C16 54.5 20.5 53 23 48 C25.5 42.5 27.5 39.5 31 39.5 C36 39.5 40 40.5 47 43'
export const CUT_PATH = 'M51.5 52 L32 13.5'

/** Same mark as a data URL, for props that only accept an image `src` (e.g. the library's SideRail). */
export function getAuralithMarkDataUrl(theme: 'dark' | 'light') {
  const [start, mid, end] = AURALITH_MARK_COLORS[theme]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none"><defs><linearGradient id="g" x1="10" y1="54" x2="54" y2="14" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${start}"/><stop offset=".5" stop-color="${mid}"/><stop offset="1" stop-color="${end}"/></linearGradient><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><rect width="64" height="64" fill="#fff"/><path d="${CUT_PATH}" stroke="#000" stroke-width="11" stroke-linecap="round"/></mask></defs><path d="${LOOP_PATH}" stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" mask="url(#m)"/><path d="${A_PATH}" stroke="url(#g)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
