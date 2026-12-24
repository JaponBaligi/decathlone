export function useToast() {
  const ui = useUiStore()
  return {
    toasts: computed(() => ui.toasts),
    show: ui.toast,
  }
}
