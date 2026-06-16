import { Col, Row, Typography } from 'antd'
import { useState } from 'react'
import { KPICardsSimple } from '../components/kpi-cards-simple'
import { LanguagesDistribution } from '../components/languages-distribution'
import { RepositoriesTableInteractive } from '../components/repositories-table-interactive'
import { useGetRepositories } from '../hooks/useGetRepositories'
import './dashboard.css'

export function Repositories() {
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)

  const { data, isLoading } = useGetRepositories({
    q: 'stars:>10000',
    sort: 'stars',
    order: 'desc',
    per_page: pageSize,
    page,
  })
  return (
    <div className="dashboard-page">
      <Typography.Title level={3} style={{ marginTop: 0, marginBottom: 12 }}>
        GitHub Analytics Repositories
      </Typography.Title>
      <div className="dashboard-section">
        <RepositoriesTableInteractive
          data={data}
          isLoading={isLoading}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={setPageSize}
        />
      </div>
      <Row gutter={[12, 12]} className="dashboard-section">
        <Col xs={24} sm={24} md={12} lg={12}>
          <KPICardsSimple data={data} isLoading={isLoading} />
        </Col>
        <Col xs={24} sm={24} md={12} lg={12}>
          <LanguagesDistribution data={data} isLoading={isLoading} />
        </Col>
      </Row>
    </div>
  )
}