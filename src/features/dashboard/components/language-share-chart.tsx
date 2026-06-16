import { Card, Empty, Progress, Space, Typography } from 'antd'

type LanguageShareItem = {
  language: string
  value: number
  color: string
}

interface LanguageShareChartProps {
  isLoading: boolean
  data: LanguageShareItem[]
}

export function LanguageShareChart({ isLoading, data }: LanguageShareChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0) || 1

  return (
    <Card title="Language Share" className="dashboard-panel-card" loading={isLoading} bordered={false}>
      {!data.length ? (
        <Empty description="No language data available" image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : (
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          {data.map((item) => (
            <div key={item.language}>
              <div className="dashboard-panel-row">
                <Typography.Text strong>{item.language}</Typography.Text>
                <Typography.Text type="secondary">{item.value} repos</Typography.Text>
              </div>
              <Progress
                percent={Math.round((item.value / total) * 100)}
                strokeColor={item.color}
                showInfo={false}
                trailColor="rgba(21, 40, 76, 0.08)"
              />
            </div>
          ))}
        </Space>
      )}
    </Card>
  )
}
