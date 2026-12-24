import { scrollToHashId } from './scrollToHash'

/** Scroll to a project, keep the URL shareable and move focus to its heading. */
export function goToProject(id: string) {
  if (!scrollToHashId(id)) return
  window.history.replaceState(window.history.state, '', `#${id}`)
  document.getElementById(`${id}-title`)?.focus({ preventScroll: true })
}
