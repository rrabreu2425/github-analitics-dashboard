import { Card, Empty, Progress, Space, Typography } from 'antd'

type StarsRangeItem = {
  range: string
  value: number
}

interface StarsRangeChartProps {
  isLoading: boolean
  data: StarsRangeItem[]
}

export function StarsRangeChart({ isLoading, data }: StarsRangeChartProps) {
  const maxValue = Math.max(...data.map((item) => item.value), 1)

  return (
    <Card title="Stars Distribution" className="dashboard-panel-card" loading={isLoading} bordered={false}>
      {!data.length ? (
        <Empty description="No stars distribution available" image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : (
        <Space direction="vertical" size={12} style={{ width: '100%' }}>
          {data.map((item) => (
            <div key={item.range}>
              <div className="dashboard-panel-row">
                <Typography.Text>{item.range}</Typography.Text>
                <Typography.Text type="secondary">{item.value}</Typography.Text>
              </div>
              <Progress
                percent={Math.round((item.value / maxValue) * 100)}
                showInfo={false}
                strokeColor={{ from: '#2f80ed', to: '#1f5fbe' }}
                trailColor="rgba(21, 40, 76, 0.08)"
              />
            </div>
          ))}
        </Space>
      )}
    </Card>
  )
}
