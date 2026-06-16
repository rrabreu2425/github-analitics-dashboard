import {
  EnvironmentOutlined,
  GithubOutlined,
  LinkOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons'
import { Avatar, Button, Card, Col, Empty, Row, Space, Spin, Statistic, Table, Tag, Typography } from 'antd'
import { useMemo } from 'react'
import type { GithubUserProfile } from '../../../types/dashboard-types'
import { useGetDevelopers } from '../hooks/use-get-developers'
import './developers.css'

export function Developers() {
  const { data, isLoading } = useGetDevelopers({
    q: 'followers:>1000 repos:>10',
    sort: 'followers',
    order: 'desc',
    per_page: 12,
    page: 1,
  })

  const developers = useMemo(() => data?.items ?? [], [data])

  const metrics = useMemo(() => {
    if (!developers.length) {
      return {
        totalProfiles: 0,
        totalFollowers: 0,
        avgFollowers: 0,
        totalPublicRepos: 0,
      }
    }

    const totalFollowers = developers.reduce((sum, developer) => sum + developer.followers, 0)
    const totalPublicRepos = developers.reduce((sum, developer) => sum + developer.public_repos, 0)

    return {
      totalProfiles: developers.length,
      totalFollowers,
      avgFollowers: Math.round(totalFollowers / developers.length),
      totalPublicRepos,
    }
  }, [developers])

  const spotlightDeveloper = developers[0]

  const columns = [
    {
      title: 'Developer',
      key: 'developer',
      render: (_: unknown, record: GithubUserProfile) => (
        <Space>
          <Avatar src={record.avatar_url} size={40} />
          <div>
            <Typography.Text strong>{record.name ?? record.login}</Typography.Text>
            <div className="developers-table-subtitle">@{record.login}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Location',
      dataIndex: 'location',
      key: 'location',
      render: (location: string | null) => location ?? 'Unknown',
    },
    {
      title: 'Followers',
      dataIndex: 'followers',
      key: 'followers',
      sorter: (a: GithubUserProfile, b: GithubUserProfile) => a.followers - b.followers,
      render: (value: number) => value.toLocaleString(),
    },
    {
      title: 'Public Repos',
      dataIndex: 'public_repos',
      key: 'public_repos',
      sorter: (a: GithubUserProfile, b: GithubUserProfile) => a.public_repos - b.public_repos,
    },
    {
      title: 'Following',
      dataIndex: 'following',
      key: 'following',
      sorter: (a: GithubUserProfile, b: GithubUserProfile) => a.following - b.following,
    },
  ]

  return (
    <div className="developers-page">
      <div className="developers-hero">
        <div>
          <Typography.Title level={2} style={{ margin: 0 }}>
            Developers Explorer
          </Typography.Title>
          <Typography.Paragraph className="developers-hero-copy">
            Discover prominent GitHub profiles ranked by community reach and public repository presence.
          </Typography.Paragraph>
        </div>
        <Tag color="blue" className="developers-hero-tag">
          GitHub users search API
        </Tag>
      </div>

      <Row gutter={[16, 16]} className="developers-metrics-row">
        <Col xs={24} sm={12} lg={6}>
          <Card loading={isLoading}>
            <Statistic title="Profiles loaded" value={metrics.totalProfiles} prefix={<UserOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card loading={isLoading}>
            <Statistic title="Followers total" value={metrics.totalFollowers} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card loading={isLoading}>
            <Statistic title="Avg followers" value={metrics.avgFollowers} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card loading={isLoading}>
            <Statistic title="Public repos" value={metrics.totalPublicRepos} prefix={<GithubOutlined />} />
          </Card>
        </Col>
      </Row>

      {isLoading ? (
        <div className="developers-loading-state">
          <Spin size="large" />
        </div>
      ) : !developers.length ? (
        <Card>
          <Empty description="No developers available for this query" />
        </Card>
      ) : (
        <>
          {spotlightDeveloper ? (
            <Card className="developers-spotlight-card">
              <Row gutter={[24, 24]} align="middle">
                <Col xs={24} md={8} lg={6}>
                  <div className="developers-spotlight-profile">
                    <Avatar src={spotlightDeveloper.avatar_url} size={104} />
                    <div>
                      <Typography.Title level={3} style={{ marginBottom: 4 }}>
                        {spotlightDeveloper.name ?? spotlightDeveloper.login}
                      </Typography.Title>
                      <Typography.Text type="secondary">@{spotlightDeveloper.login}</Typography.Text>
                    </div>
                  </div>
                </Col>
                <Col xs={24} md={16} lg={18}>
                  <Typography.Paragraph className="developers-spotlight-bio">
                    {spotlightDeveloper.bio ?? 'This developer has no public bio available.'}
                  </Typography.Paragraph>
                  <Space size={[8, 8]} wrap>
                    {spotlightDeveloper.location ? (
                      <Tag icon={<EnvironmentOutlined />}>{spotlightDeveloper.location}</Tag>
                    ) : null}
                    {spotlightDeveloper.company ? <Tag>{spotlightDeveloper.company}</Tag> : null}
                    <Tag color="geekblue">{spotlightDeveloper.followers.toLocaleString()} followers</Tag>
                    <Tag color="green">{spotlightDeveloper.public_repos} public repos</Tag>
                  </Space>
                  <div className="developers-spotlight-actions">
                    <Button type="primary" href={spotlightDeveloper.html_url} target="_blank" icon={<GithubOutlined />}>
                      View profile
                    </Button>
                    {spotlightDeveloper.blog ? (
                      <Button href={spotlightDeveloper.blog} target="_blank" icon={<LinkOutlined />}>
                        Website
                      </Button>
                    ) : null}
                  </div>
                </Col>
              </Row>
            </Card>
          ) : null}

          <Row gutter={[16, 16]} className="developers-grid">
            {developers.map((developer) => (
              <Col xs={24} sm={12} xl={8} key={developer.id}>
                <Card className="developers-card" hoverable>
                  <div className="developers-card-header">
                    <Avatar src={developer.avatar_url} size={56} />
                    <div>
                      <Typography.Text strong>{developer.name ?? developer.login}</Typography.Text>
                      <div className="developers-table-subtitle">@{developer.login}</div>
                    </div>
                  </div>
                  <Typography.Paragraph ellipsis={{ rows: 3 }} className="developers-card-bio">
                    {developer.bio ?? 'No public bio available.'}
                  </Typography.Paragraph>
                  <Space size={[8, 8]} wrap>
                    <Tag color="blue">{developer.followers.toLocaleString()} followers</Tag>
                    <Tag color="purple">{developer.public_repos} repos</Tag>
                    {developer.location ? <Tag>{developer.location}</Tag> : null}
                  </Space>
                  <div className="developers-card-footer">
                    <Button type="link" href={developer.html_url} target="_blank" icon={<GithubOutlined />}>
                      Open GitHub
                    </Button>
                  </div>
                </Card>
              </Col>
            ))}
          </Row>

          <Card title="Developers ranking" className="developers-table-card">
            <Table<GithubUserProfile>
              columns={columns}
              dataSource={developers}
              rowKey="id"
              pagination={false}
              size="small"
            />
          </Card>
        </>
      )}
    </div>
  )
}