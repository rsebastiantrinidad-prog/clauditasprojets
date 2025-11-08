import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Target, ListTodo } from 'lucide-react'
import { cn } from '../../lib/utils'

const navigation = [
  { name: 'Dashboard', to: '/', icon: LayoutDashboard },
  { name: 'Sprints', to: '/sprints', icon: Target },
  { name: 'Backlog', to: '/backlog', icon: ListTodo },
]

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-card border-r border-border min-h-screen">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary">Sprint Manager</h1>
        <p className="text-sm text-muted-foreground mt-1">Gestión de sprints</p>
      </div>

      <nav className="px-3 space-y-1">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )
            }
          >
            <item.icon className="h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
