import { Outlet } from '@tanstack/react-router'
import { Layout } from 'antd'
import { AppNavbar } from './AppNavbar'

const { Content } = Layout

export function AppLayout() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <AppNavbar />
      <Content style={{ padding: '24px 32px' }}>
        <Outlet />
      </Content>
    </Layout>
  )
}
