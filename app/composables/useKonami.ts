const SEQUENCE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

/** Détecte une séquence de touches connue, hors champs de saisie. */
export function useKonami(onMatch: () => void) {
  let index = 0
  function onKey(event: KeyboardEvent) {
    const target = event.target as HTMLElement | null
    if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key
    index = key === SEQUENCE[index] ? index + 1 : key === SEQUENCE[0] ? 1 : 0
    if (index === SEQUENCE.length) {
      index = 0
      onMatch()
    }
  }
  onMounted(() => window.addEventListener('keydown', onKey))
  onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
}
