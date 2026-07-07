// Original mark: a sunrise arc over a horizon line — ties back to the
// brand line "roasted at first light" without leaning on cup/bean cliches.

export function mark({ arcColor = '#C1622D', lineColor = '#E8A33D', size = 64 } = {}) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solstice Coffee Co. mark">
      <path d="M8 42a24 24 0 0 1 48 0" stroke="${arcColor}" stroke-width="5" stroke-linecap="round"/>
      <line x1="4" y1="48" x2="60" y2="48" stroke="${lineColor}" stroke-width="5" stroke-linecap="round"/>
      <line x1="12" y1="56" x2="52" y2="56" stroke="${lineColor}" stroke-width="5" stroke-linecap="round" opacity="0.55"/>
    </svg>
  `;
}

export function wordmark({ textColor = '#2B1B14', subColor = '#6B7A5E', size = 'md' } = {}) {
  const titleSize = size === 'lg' ? 40 : size === 'sm' ? 22 : 28;
  return `
    <div class="wordmark" style="color:${textColor}">
      <span class="wordmark-title" style="font-size:${titleSize}px">Solstice</span>
      <span class="wordmark-sub" style="color:${subColor}">COFFEE CO.</span>
    </div>
  `;
}

export function lockup({ variant = 'light', size = 'md' } = {}) {
  const colors =
    variant === 'dark'
      ? { arcColor: '#E8A33D', lineColor: '#F6EDE1', textColor: '#F6EDE1', subColor: '#E8A33D' }
      : { arcColor: '#C1622D', lineColor: '#E8A33D', textColor: '#2B1B14', subColor: '#6B7A5E' };

  const markSize = size === 'lg' ? 72 : size === 'sm' ? 40 : 56;

  return `
    <div class="lockup">
      ${mark({ arcColor: colors.arcColor, lineColor: colors.lineColor, size: markSize })}
      ${wordmark({ textColor: colors.textColor, subColor: colors.subColor, size })}
    </div>
  `;
}
