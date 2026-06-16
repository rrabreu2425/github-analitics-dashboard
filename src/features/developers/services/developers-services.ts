import { ApiClientService } from '../../../api/api-client-service';
import type {
    GithubSearchUsersResponse,
    GithubUserProfile,
    SearchUsersParams,
} from '../../../types/dashboard-types';

export class DevelopersServices {
  public static async searchDevelopers(
    params: SearchUsersParams = {},
  ): Promise<{ totalCount: number; items: GithubUserProfile[] }> {
    const response = await ApiClientService.githubApi.get<GithubSearchUsersResponse>('/search/users', {
      params: {
        q: params.q ?? 'followers:>1000 repos:>10',
        sort: params.sort ?? 'followers',
        order: params.order ?? 'desc',
        per_page: params.per_page ?? 12,
        page: params.page ?? 1,
      },
    })

    const profiles = await Promise.all(
      response.data.items.map((user) =>
        ApiClientService.githubApi
          .get<GithubUserProfile>(`/users/${user.login}`)
          .then((profileResponse) => profileResponse.data),
      ),
    )

    return {
      totalCount: response.data.total_count,
      items: profiles,
    }
  }
}