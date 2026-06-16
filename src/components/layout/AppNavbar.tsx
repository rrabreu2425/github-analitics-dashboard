import { Link, useRouterState } from '@tanstack/react-router'
import { Layout, Menu } from 'antd'

const { Header } = Layout

const menuItems = [
  {
    key: '/',
    label: <Link to="/">Dashboard</Link>,
  },
  {
    key: '/developers',
    label: <Link to="/developers">Developers</Link>,
  },
  {
    key: '/repositories',
    label: <Link to="/repositories">Repositories</Link>,
  },
]

export function AppNavbar() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  const selectedKey =
    menuItems.find((item) => pathname === item.key || pathname.startsWith(`${item.key}/`))?.key ?? '/'

  return (
    <Header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        paddingInline: 24,
      }}
    >
      <div
        style={{
          color: '#fff',
          fontWeight: 700,
          marginRight: 24,
          whiteSpace: 'nowrap',
        }}
      >
        GitHub Analytics
      </div>

      <Menu
        theme="dark"
        mode="horizontal"
        selectedKeys={[selectedKey]}
        items={menuItems}
        style={{ minWidth: 0, flex: 1 }}
      />
    </Header>
  )
}
