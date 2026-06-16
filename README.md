# GitHub Analytics Dashboard

A web application built with React, TypeScript, and Vite to visualize GitHub analytics for repositories and developers.

The goal of this app is to help you explore GitHub activity through clear metrics and charts, including repository performance, language usage, stars distribution, and developer insights.

## What This App Shows

- Repository analytics: top repositories, stars-related metrics, and language distribution.
- Developer analytics: contributor/developer-focused views and summary indicators.
- Dashboard overview: high-level KPIs and trends across your GitHub data.

## Main Sections

- Home (`/`): global dashboard overview.
- Repositories (`/repositories`): repository and language analytics.
- Developers (`/developers`): developer-focused analytics.

## Tech Stack

- React 19
- TypeScript
- Vite
- TanStack Router
- TanStack Query
- Axios
- Ant Design

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root using this template:

```env
VITE_GITHUB_API_BASE_URL=https://api.github.com/
VITE_GITHUB_TOKEN=your_github_personal_access_token_here
```

Notes:

- `VITE_GITHUB_TOKEN` is optional but recommended to avoid strict GitHub rate limits.
- Never commit `.env` to version control.

### 3. Run the app

```bash
npm run dev
```

## Available Scripts

- `npm run dev`: start local development server.
- `npm run build`: build for production.
- `npm run preview`: preview the production build.
- `npm run lint`: run lint checks.

## API and Authentication

The app uses the GitHub REST API through an Axios client.

- Base URL is read from `VITE_GITHUB_API_BASE_URL`.
- If `VITE_GITHUB_TOKEN` is provided, requests include `Authorization: Bearer <token>`.

## Why This Project

This project is useful for quickly understanding GitHub repository and developer performance in one place, making it easier to track activity, identify trends, and compare results across projects.
