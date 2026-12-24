export function useDebounce<T>(source: Ref<T>, delay = 250) {
  const debounced = ref(source.value) as Ref<T>
  let timer: ReturnType<typeof setTimeout> | undefined
  watch(source, (value) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      debounced.value = value
    }, delay)
  })
  onBeforeUnmount(() => {
    if (timer) clearTimeout(timer)
  })
  return debounced
}
