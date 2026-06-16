export type GithubRepositoryOwner = {
	login: string;
	id: number;
	avatar_url: string;
	html_url: string;
	type: string;
};

export type GithubUserItem = {
	login: string;
	id: number;
	avatar_url: string;
	html_url: string;
	type: string;
	score: number;
};

export type GithubUserProfile = GithubUserItem & {
	name: string | null;
	company: string | null;
	blog: string | null;
	location: string | null;
	email: string | null;
	bio: string | null;
	public_repos: number;
	public_gists: number;
	followers: number;
	following: number;
	created_at: string;
	updated_at: string;
};

export type GithubRepositoryItem = {
	id: number;
	name: string;
	full_name: string;
	description: string | null;
	html_url: string;
	language: string | null;
	stargazers_count: number;
	forks_count: number;
	open_issues_count: number;
	watchers_count: number;
	created_at: string;
	updated_at: string;
	pushed_at: string;
	default_branch: string;
	topics: string[];
	owner: GithubRepositoryOwner;
};

export type GithubSearchRepositoriesResponse = {
	total_count: number;
	incomplete_results: boolean;
	items: GithubRepositoryItem[];
};

export type GithubSearchUsersResponse = {
	total_count: number;
	incomplete_results: boolean;
	items: GithubUserItem[];
};

export type SearchRepositoriesParams = {
	q?: string;
	sort?: "stars" | "forks" | "help-wanted-issues" | "updated";
	order?: "desc" | "asc";
	per_page?: number;
	page?: number;
};

export type SearchUsersParams = {
	q?: string;
	sort?: "followers" | "repositories" | "joined";
	order?: "desc" | "asc";
	per_page?: number;
	page?: number;
};
