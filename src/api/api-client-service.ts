import axios from "axios";

const githubToken = import.meta.env.VITE_GITHUB_TOKEN;

export class ApiClientService {
	public static readonly githubApi = axios.create({
		baseURL: import.meta.env.VITE_GITHUB_API_BASE_URL,
		headers: githubToken
			? {
				Authorization: `Bearer ${githubToken}`,
			  }
			: undefined,
	});
}