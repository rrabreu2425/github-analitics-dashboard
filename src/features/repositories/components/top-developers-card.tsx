import { Card, List, Tag, Typography } from 'antd'

type TrendingRepository = {
  name: string
  starsToday: number
  language: string
}

const trendingRepositories: TrendingRepository[] = [
  { name: 'ai-agent-starter', starsToday: 420, language: 'TypeScript' },
  { name: 'rust-observability-kit', starsToday: 338, language: 'Rust' },
  { name: 'cloud-cost-optimizer', starsToday: 275, language: 'Go' },
  { name: 'python-data-recipes', starsToday: 194, language: 'Python' },
]

export function TopDevelopersCard() {
  return (
    <Card title="Trending Repositories">
      <List
        itemLayout="horizontal"
        dataSource={trendingRepositories}
        renderItem={(item) => (
          <List.Item>
            <List.Item.Meta
              title={<Typography.Text strong>{item.name}</Typography.Text>}
              description={<Tag>{item.language}</Tag>}
            />
            <Typography.Text>{`+${item.starsToday} stars today`}</Typography.Text>
          </List.Item>
        )}
      />
    </Card>
  )
}