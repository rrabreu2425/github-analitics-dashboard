import { useQuery } from '@tanstack/react-query'
import type { SearchUsersParams } from '../../../types/dashboard-types'
import { DevelopersServices } from '../services/developers-services'

const getDevelopersQueryKey = (params: SearchUsersParams = {}) => ['developers', params] as const

export const useGetDevelopers = (params: SearchUsersParams = {}) => {
  return useQuery({
    queryKey: getDevelopersQueryKey(params),
    queryFn: () => DevelopersServices.searchDevelopers(params),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
  })
}