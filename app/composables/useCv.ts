export function useCv() {
  return useAsyncData('cv', () => queryCollection('cv').first())
}
