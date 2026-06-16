import { useQuery } from "@tanstack/react-query";
import type { SearchRepositoriesParams } from "../../../types/dashboard-types";
import { RepositoriesService } from '../services/repositories-services';


const getRepositoriesQueryKey = (params: SearchRepositoriesParams = {}) =>
	["repositories", params] as const;

export const useGetRepositories = (params: SearchRepositoriesParams = {}) => {
	return useQuery({
		queryKey: getRepositoriesQueryKey(params),
		queryFn: () => RepositoriesService.searchRepositories(params),
		staleTime: 5 * 60 * 1000,
		gcTime: 30 * 60 * 1000,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
		refetchOnMount: false,
	});
};
