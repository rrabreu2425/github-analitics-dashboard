import { Avatar, Button, Card, Space, Table, Tag, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import type { GithubRepositoryItem } from '../../../types/dashboard-types'

interface TrendingRepositoriesTableProps {
  isLoading: boolean
  data: GithubRepositoryItem[]
}

const columns: ColumnsType<GithubRepositoryItem> = [
  {
    title: 'Repository',
    key: 'repo',
    render: (_, record) => (
      <Space>
        <Avatar src={record.owner.avatar_url} size={36} />
        <div>
          <Typography.Text strong>{record.full_name}</Typography.Text>
          <div className="dashboard-table-subtitle">{record.description ?? 'No description available'}</div>
        </div>
      </Space>
    ),
  },
  {
    title: 'Language',
    dataIndex: 'language',
    key: 'language',
    render: (language: string | null) => <Tag color="geekblue">{language ?? 'N/A'}</Tag>,
  },
  {
    title: 'Stars',
    dataIndex: 'stargazers_count',
    key: 'stargazers_count',
    sorter: (a, b) => a.stargazers_count - b.stargazers_count,
    render: (value: number) => value.toLocaleString(),
  },
  {
    title: 'Forks',
    dataIndex: 'forks_count',
    key: 'forks_count',
    sorter: (a, b) => a.forks_count - b.forks_count,
    render: (value: number) => value.toLocaleString(),
  },
  {
    title: 'Updated',
    dataIndex: 'updated_at',
    key: 'updated_at',
    render: (value: string) => new Date(value).toLocaleDateString(),
  },
  {
    title: 'Link',
    key: 'link',
    render: (_, record) => (
      <Button type="link" href={record.html_url} target="_blank">
        Open
      </Button>
    ),
  },
]

export function TrendingRepositoriesTable({ isLoading, data }: TrendingRepositoriesTableProps) {
  return (
    <Card title="Top Repositories" className="dashboard-table-card" bordered={false}>
      <Table<GithubRepositoryItem>
        loading={isLoading}
        columns={columns}
        dataSource={data}
        rowKey="id"
        size="small"
        pagination={{ pageSize: 8, showSizeChanger: false }}
        scroll={{ x: 940 }}
      />
    </Card>
  )
}
