import type { FilterResponse, ProductListResponse } from '~/types'

export function useProducts() {
  const { api } = useApi()

  function list(params: URLSearchParams) {
    return api<ProductListResponse>(`/catalog/products?${params.toString()}`)
  }

  function filters(params: URLSearchParams) {
    return api<FilterResponse>(`/catalog/filters?${params.toString()}`)
  }

  return { list, filters }
}
