import { Card, Col, Row, Statistic } from 'antd'

const kpiData = [
  { title: 'Repos', value: 124 },
  { title: 'Stars', value: 18672 },
  { title: 'Forks', value: 4210 },
  { title: 'Users', value: 936 },
]

export function KPICards() {
  return (
    <Row gutter={[16, 16]}>
      {kpiData.map((item) => (
        <Col xs={24} sm={12} md={12} lg={6} key={item.title}>
          <Card>
            <Statistic title={item.title} value={item.value} />
          </Card>
        </Col>
      ))}
    </Row>
  )
}