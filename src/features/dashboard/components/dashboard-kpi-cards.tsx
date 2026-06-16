import { FireOutlined, ForkOutlined, StarOutlined, TagsOutlined } from '@ant-design/icons'
import { Card, Col, Row, Statistic } from 'antd'

type DashboardKPI = {
  totalRepos: number
  totalStars: number
  totalForks: number
  totalLanguages: number
}

interface DashboardKPICardsProps {
  isLoading: boolean
  stats: DashboardKPI
}

export function DashboardKPICards({ isLoading, stats }: DashboardKPICardsProps) {
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={12} xl={6}>
        <Card loading={isLoading} className="dashboard-stat-card" bordered={false}>
          <Statistic title="Tracked repositories" value={stats.totalRepos} prefix={<FireOutlined />} />
        </Card>
      </Col>
      <Col xs={24} sm={12} xl={6}>
        <Card loading={isLoading} className="dashboard-stat-card" bordered={false}>
          <Statistic title="Total stars" value={stats.totalStars} prefix={<StarOutlined />} />
        </Card>
      </Col>
      <Col xs={24} sm={12} xl={6}>
        <Card loading={isLoading} className="dashboard-stat-card" bordered={false}>
          <Statistic title="Total forks" value={stats.totalForks} prefix={<ForkOutlined />} />
        </Card>
      </Col>
      <Col xs={24} sm={12} xl={6}>
        <Card loading={isLoading} className="dashboard-stat-card" bordered={false}>
          <Statistic title="Active languages" value={stats.totalLanguages} prefix={<TagsOutlined />} />
        </Card>
      </Col>
    </Row>
  )
}
