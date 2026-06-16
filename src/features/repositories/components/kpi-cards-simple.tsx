import { Card, Col, Row, Statistic } from 'antd'
import { useMemo } from 'react'
import type { GithubSearchRepositoriesResponse } from '../../../types/dashboard-types'

interface KPICardsProps {
  data?: GithubSearchRepositoriesResponse
  isLoading: boolean
}

export function KPICardsSimple({ data, isLoading }: KPICardsProps) {
  const stats = useMemo(() => {
    if (!data?.items) {
      return {
        totalRepos: 0,
        totalStars: 0,
        totalForks: 0,
        avgStars: 0,
      }
    }

    const items = data.items
    const totalStars = items.reduce((sum, repo) => sum + repo.stargazers_count, 0)
    const totalForks = items.reduce((sum, repo) => sum + repo.forks_count, 0)

    return {
      totalRepos: data.total_count,
      totalStars: totalStars,
      totalForks: totalForks,
      avgStars: Math.round(totalStars / items.length),
    }
  }, [data])

  const kpiData = [
    { title: 'Total Repos Found', value: stats.totalRepos },
    { title: 'Total Stars (Page)', value: stats.totalStars },
    { title: 'Total Forks (Page)', value: stats.totalForks },
    { title: 'Avg Stars/Repo', value: stats.avgStars },
  ]

  return (
    <Row gutter={[16, 16]}>
      {kpiData.map((item) => (
        <Col xs={24} sm={12} md={12} lg={12} key={item.title}>
          <Card loading={isLoading}>
            <Statistic title={item.title} value={item.value} />
          </Card>
        </Col>
      ))}
    </Row>
  )
}
