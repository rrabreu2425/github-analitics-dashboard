import { ApiClientService } from "../../../api/api-client-service";
import type {
	GithubSearchRepositoriesResponse,
	SearchRepositoriesParams,
} from "../../../types/dashboard-types";

export type KPIStats = {
	totalRepos: number;
	totalStars: number;
	totalForks: number;
	totalUsers: number;
};

export type StarsDistributionData = {
	range: string;
	value: number;
};

export class RepositoriesService {
	public static async searchRepositories(
		params: SearchRepositoriesParams = {}
	): Promise<GithubSearchRepositoriesResponse> {
		const response = await ApiClientService.githubApi.get<GithubSearchRepositoriesResponse>(
			"/search/repositories",
			{
				params: {
					q: params.q ?? "stars:>10000",
					sort: params.sort ?? "stars",
					order: params.order ?? "desc",
					per_page: params.per_page ?? 30,
					page: params.page ?? 1,
				},
			}
		);
		return response.data;
	}
}
