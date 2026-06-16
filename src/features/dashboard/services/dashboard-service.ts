import { ApiClientService } from '../../../api/api-client-service'
import type { GithubSearchRepositoriesResponse } from '../../../types/dashboard-types'

export type DashboardOverviewParams = {
  featuredQuery?: string
  trendDays?: number
  trendingMinStars?: number
  perPageFeatured?: number
  perPageTrending?: number
}

export type DashboardOverviewResponse = {
  featured: GithubSearchRepositoriesResponse
  trending: GithubSearchRepositoriesResponse
  fetchedAt: string
}

const formatDate = (date: Date) => {
  return date.toISOString().split('T')[0]
}

export class DashboardService {
  public static async getOverview(params: DashboardOverviewParams = {}): Promise<DashboardOverviewResponse> {
    const trendDays = params.trendDays ?? 30
    const minStars = params.trendingMinStars ?? 100
    const createdAfter = formatDate(new Date(Date.now() - trendDays * 24 * 60 * 60 * 1000))

    const [featured, trending] = await Promise.all([
      ApiClientService.githubApi.get<GithubSearchRepositoriesResponse>('/search/repositories', {
        params: {
          q: params.featuredQuery ?? 'stars:>10000 archived:false',
          sort: 'stars',
          order: 'desc',
          per_page: params.perPageFeatured ?? 20,
          page: 1,
        },
      }),
      ApiClientService.githubApi.get<GithubSearchRepositoriesResponse>('/search/repositories', {
        params: {
          q: `created:>${createdAfter} stars:>${minStars} archived:false`,
          sort: 'stars',
          order: 'desc',
          per_page: params.perPageTrending ?? 20,
          page: 1,
        },
      }),
    ])

    return {
      featured: featured.data,
      trending: trending.data,
      fetchedAt: new Date().toISOString(),
    }
  }
}
