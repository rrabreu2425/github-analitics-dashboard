import { CodeOutlined, ExclamationCircleOutlined, ForkOutlined, GithubOutlined, StarOutlined } from '@ant-design/icons'
import { Card, Input, Space, Table, Tag, Tooltip } from 'antd'
import React, { useMemo, useState } from 'react'
import type { GithubRepositoryItem, GithubSearchRepositoriesResponse } from '../../../types/dashboard-types'

interface RepositoriesTableInteractiveProps {
  data?: GithubSearchRepositoriesResponse
  isLoading: boolean
  page: number
  pageSize: number
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}

export function RepositoriesTableInteractive({
  data,
  isLoading,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
}: RepositoriesTableInteractiveProps) {
  const [searchText, setSearchText] = useState('')

  // GitHub API limits search results to 1000 (100 pages * 10 items, 50 pages * 20 items, etc.)
  const MAX_RESULTS = 1000
  const effectiveTotal = Math.min(data?.total_count || 0, MAX_RESULTS)

  const filteredData = useMemo(() => {
    if (!data?.items) return []
    return data.items.filter(
      (repo) =>
        repo.name.toLowerCase().includes(searchText.toLowerCase()) ||
        repo.description?.toLowerCase().includes(searchText.toLowerCase()) ||
        repo.language?.toLowerCase().includes(searchText.toLowerCase())
    )
  }, [data, searchText])

  const handlePageSizeChange = (size: number) => {
    // Reset to page 1 when changing page size to avoid exceeding GitHub's 1000 result limit
    const newMaxPage = Math.floor(MAX_RESULTS / size)
    if (page > newMaxPage) {
      onPageChange(1)
    }
    onPageSizeChange(size)
  }

  const columns = [
    {
      title: 'Repository',
      key: 'name',
      width: 250,
      render: (_: unknown, record: GithubRepositoryItem) => (
        <Tooltip title={record.description}>
          <a href={record.html_url} target="_blank" rel="noopener noreferrer" className="repo-link">
            <GithubOutlined style={{ marginRight: 8 }} />
            {record.name}
          </a>
        </Tooltip>
      ),
    },
    {
      title: 'Owner',
      dataIndex: ['owner', 'login'],
      key: 'owner',
      width: 150,
      render: (owner: string, record: GithubRepositoryItem) => (
        <a href={record.owner.html_url} target="_blank" rel="noopener noreferrer">
          {owner}
        </a>
      ),
    },
    {
      title: 'Language',
      dataIndex: 'language',
      key: 'language',
      width: 120,
      render: (language: string | null) =>
        language ? (
          <Tag>
            <CodeOutlined /> {language}
          </Tag>
        ) : (
          <Tag>N/A</Tag>
        ),
      filters: [
        ...new Set(
          filteredData
            .map((r) => r.language)
            .filter((l) => l !== null)
        ),
      ].map((lang) => ({ text: lang, value: lang })),
      onFilter: (value: React.Key | boolean, record: GithubRepositoryItem) =>
        String(record.language) === String(value),
    },
    {
      title: 'Stars',
      dataIndex: 'stargazers_count',
      key: 'stars',
      width: 100,
      sorter: (a: GithubRepositoryItem, b: GithubRepositoryItem) =>
        a.stargazers_count - b.stargazers_count,
      render: (stars: number) => (
        <Space size={4}>
          <StarOutlined style={{ color: '#faad14' }} />
          {stars.toLocaleString()}
        </Space>
      ),
    },
    {
      title: 'Forks',
      dataIndex: 'forks_count',
      key: 'forks',
      width: 100,
      sorter: (a: GithubRepositoryItem, b: GithubRepositoryItem) =>
        a.forks_count - b.forks_count,
      render: (forks: number) => (
        <Space size={4}>
          <ForkOutlined />
          {forks.toLocaleString()}
        </Space>
      ),
    },
    {
      title: 'Open Issues',
      dataIndex: 'open_issues_count',
      key: 'issues',
      width: 120,
      sorter: (a: GithubRepositoryItem, b: GithubRepositoryItem) =>
        a.open_issues_count - b.open_issues_count,
      render: (issues: number) => (
        <Space size={4}>
          <ExclamationCircleOutlined />
          {issues.toLocaleString()}
        </Space>
      ),
    },
    {
      title: 'Created',
      dataIndex: 'created_at',
      key: 'created',
      width: 120,
      render: (date: string) => new Date(date).toLocaleDateString(),
      sorter: (a: GithubRepositoryItem, b: GithubRepositoryItem) =>
        new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
    },
    {
      title: 'Updated',
      dataIndex: 'updated_at',
      key: 'updated',
      width: 120,
      render: (date: string) => new Date(date).toLocaleDateString(),
      sorter: (a: GithubRepositoryItem, b: GithubRepositoryItem) =>
        new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime(),
    },
  ]

  return (
    <Card
      title="Repositories Overview"
      extra={
        <Input.Search
          placeholder="Search repositories..."
          allowClear
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ width: 250 }}
        />
      }
      size="small"
    >
      <Table
        columns={columns}
        dataSource={filteredData}
        loading={isLoading}
        rowKey="id"
        pagination={{
          current: page,
          pageSize: pageSize,
          total: effectiveTotal,
          onChange: onPageChange,
          onShowSizeChange: (_current, size) => handlePageSizeChange(size),
          showSizeChanger: true,
          pageSizeOptions: ['10', '20', '50', '100'],
          showTotal: (total) => (
            <span>
              {`Total ${total.toLocaleString()} repositories`}
              {total >= MAX_RESULTS && (
                <span style={{ color: '#faad14', marginLeft: 8 }}>
                  (GitHub API limit: max 1000 results)
                </span>
              )}
            </span>
          ),
        }}
        scroll={{ x: true }}
        size="small"
      />
    </Card>
  )
}
