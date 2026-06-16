import { useQuery } from '@tanstack/react-query'
import { DashboardService, type DashboardOverviewParams } from '../services/dashboard-service'

const getDashboardOverviewQueryKey = (params: DashboardOverviewParams = {}) => ['dashboard-overview', params] as const

export const useGetDashboardOverview = (params: DashboardOverviewParams = {}) => {
  return useQuery({
    queryKey: getDashboardOverviewQueryKey(params),
    queryFn: () => DashboardService.getOverview(params),
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    refetchOnMount: false,
  })
}
