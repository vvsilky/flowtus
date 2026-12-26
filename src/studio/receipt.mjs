export function ripples() {
  return `<svg class="guilloche" viewBox="0 0 560 100" preserveAspectRatio="none" aria-hidden="true">${Array.from({ length: 54 }, (_, i) => `<path fill="none" stroke="currentColor" stroke-width=".72" opacity=".47" d="M-20 ${i * 2} C120 ${150 - i * 3} 210 ${-105 + 4 * i} 340 ${54 + i * 0.64} S500 ${60 - i * 2} 600 ${20 + 1.6 * i}"/>`).join('')}</svg>`
}
