import { Card, Progress, Space, Typography } from 'antd'

const starsDistribution = [
  { range: '0 - 100', value: 35 },
  { range: '101 - 500', value: 27 },
  { range: '501 - 2k', value: 22 },
  { range: '2k+', value: 16 },
]

export function StartsDistributionsChart() {
  return (
    <Card title="Stars Distribution" style={{ height: '100%' }}>
      <Space direction="vertical" size={14} style={{ width: '100%' }}>
        {starsDistribution.map((item) => (
          <div key={item.range}>
            <Typography.Text>{item.range}</Typography.Text>
            <Progress percent={item.value} showInfo={false} />
          </div>
        ))}
      </Space>
    </Card>
  )
}