import { Card, Progress, Space, Spin, Typography } from 'antd'
import { useMemo } from 'react'
import type { GithubSearchRepositoriesResponse } from '../../../types/dashboard-types'
import { getColorForLanguage } from '../../repositories/hooks/useGetLanguagesDistribution'

interface LanguagesDistributionProps {
  data?: GithubSearchRepositoriesResponse
  isLoading: boolean
}

export function LanguagesDistribution({ data, isLoading }: LanguagesDistributionProps) {
  const distribution = useMemo(() => {
    if (!data?.items) return []

    const languageMap = new Map<string, number>()

    data.items.forEach((repo) => {
      if (repo.language) {
        languageMap.set(repo.language, (languageMap.get(repo.language) ?? 0) + 1)
      }
    })

    return Array.from(languageMap.entries())
      .map(([name, count]) => ({
        name,
        value: count,
        strokeColor: getColorForLanguage(name),
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10)
  }, [data])

  if (isLoading) {
    return (
      <Card title="Languages Distribution" style={{ height: '100%' }}>
        <Spin />
      </Card>
    )
  }

  const total = distribution.reduce((sum, item) => sum + item.value, 0) || 1

  return (
    <Card title="Languages Distribution" style={{ height: '100%' }}>
      <Space direction="vertical" size={14} style={{ width: '100%' }}>
        {distribution.map((item) => (
          <div key={item.name}>
            <Typography.Text>
              {item.name} ({item.value})
            </Typography.Text>
            <Progress
              percent={Math.round((item.value / total) * 100)}
              strokeColor={item.strokeColor}
              showInfo={false}
            />
          </div>
        ))}
      </Space>
    </Card>
  )
}
