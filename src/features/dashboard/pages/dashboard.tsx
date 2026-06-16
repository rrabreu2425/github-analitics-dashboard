import { ClockCircleOutlined, ThunderboltOutlined } from '@ant-design/icons'
import { Col, Row, Tag, Typography } from 'antd'
import { useMemo } from 'react'
import { getColorForLanguage } from '../../repositories/hooks/useGetLanguagesDistribution'
import { DashboardKPICards } from '../components/dashboard-kpi-cards'
import { LanguageShareChart } from '../components/language-share-chart'
import { StarsRangeChart } from '../components/stars-range-chart'
import { TrendingRepositoriesTable } from '../components/trending-repositories-table'
import { useGetDashboardOverview } from '../hooks/use-get-dashboard-overview'
import './dashboard.css'

export function Dashboard() {
  const { data, isLoading } = useGetDashboardOverview({
    trendDays: 30,
    trendingMinStars: 100,
    perPageFeatured: 20,
    perPageTrending: 20,
  })

  const featuredRepositories = useMemo(() => data?.featured.items ?? [], [data])

  const dashboardStats = useMemo(() => {
    if (!featuredRepositories.length) {
      return {
        totalRepos: 0,
        totalStars: 0,
        totalForks: 0,
        totalLanguages: 0,
      }
    }

    const totalStars = featuredRepositories.reduce((acc, repo) => acc + repo.stargazers_count, 0)
    const totalForks = featuredRepositories.reduce((acc, repo) => acc + repo.forks_count, 0)
    const languages = new Set(featuredRepositories.map((repo) => repo.language).filter(Boolean))

    return {
      totalRepos: featuredRepositories.length,
      totalStars,
      totalForks,
      totalLanguages: languages.size,
    }
  }, [featuredRepositories])

  const languageShareData = useMemo(() => {
    const languageMap = new Map<string, number>()

    featuredRepositories.forEach((repo) => {
      if (repo.language) {
        languageMap.set(repo.language, (languageMap.get(repo.language) ?? 0) + 1)
      }
    })

    return Array.from(languageMap.entries())
      .map(([language, value]) => ({
        language,
        value,
        color: getColorForLanguage(language),
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8)
  }, [featuredRepositories])

  const starsRangeData = useMemo(() => {
    const ranges = [
      { range: '0 - 1k', min: 0, max: 1000 },
      { range: '1k - 5k', min: 1001, max: 5000 },
      { range: '5k - 20k', min: 5001, max: 20000 },
      { range: '20k - 50k', min: 20001, max: 50000 },
      { range: '50k+', min: 50001, max: Number.POSITIVE_INFINITY },
    ]

    return ranges.map((bucket) => ({
      range: bucket.range,
      value: featuredRepositories.filter(
        (repo) => repo.stargazers_count >= bucket.min && repo.stargazers_count <= bucket.max,
      ).length,
    }))
  }, [featuredRepositories])

  return (
    <div className="dashboard-overview-page">
      <div className="dashboard-overview-hero">
        <div>
          <Typography.Title level={2} style={{ margin: 0 }}>
            GitHub Insights Command Center
          </Typography.Title>
          <Typography.Paragraph className="dashboard-overview-copy">
            Real-time repository intelligence built from GitHub search endpoints. Track leaders by stars,
            language momentum, and ecosystem distribution in a single view.
          </Typography.Paragraph>
        </div>
        <div className="dashboard-overview-tags">
          <Tag icon={<ThunderboltOutlined />} color="blue">
            Live API data
          </Tag>
          <Tag icon={<ClockCircleOutlined />} color="geekblue">
            Updated {data?.fetchedAt ? new Date(data.fetchedAt).toLocaleTimeString() : 'just now'}
          </Tag>
        </div>
      </div>

      <div className="dashboard-overview-section">
        <DashboardKPICards isLoading={isLoading} stats={dashboardStats} />
      </div>

      <Row gutter={[16, 16]} className="dashboard-overview-section">
        <Col xs={24} xl={12}>
          <LanguageShareChart isLoading={isLoading} data={languageShareData} />
        </Col>
        <Col xs={24} xl={12}>
          <StarsRangeChart isLoading={isLoading} data={starsRangeData} />
        </Col>
      </Row>

      <div className="dashboard-overview-section">
        <TrendingRepositoriesTable isLoading={isLoading} data={featuredRepositories} />
      </div>
    </div>
  )
}