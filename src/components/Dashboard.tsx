import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Target, ListTodo, Calendar } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/card'
import { Button } from './ui/button'
import { useSprintStore } from '../stores/useSprintStore'

export const Dashboard = () => {
  const { sprints, tasks, fetchSprints, fetchTasks } = useSprintStore()

  useEffect(() => {
    fetchSprints()
    fetchTasks()
  }, [fetchSprints, fetchTasks])

  const activeSprints = sprints.filter(s => s.status === 'active')
  const backlogTasks = tasks.filter(t => t.sprint_id === null)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Vista general de tus sprints y tareas</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardDescription>Sprints Activos</CardDescription>
                <CardTitle className="text-3xl">{activeSprints.length}</CardTitle>
              </div>
              <Target className="h-8 w-8 text-primary" />
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardDescription>Total Sprints</CardDescription>
                <CardTitle className="text-3xl">{sprints.length}</CardTitle>
              </div>
              <Calendar className="h-8 w-8 text-primary" />
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardDescription>Tareas en Backlog</CardDescription>
                <CardTitle className="text-3xl">{backlogTasks.length}</CardTitle>
              </div>
              <ListTodo className="h-8 w-8 text-primary" />
            </div>
          </CardHeader>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sprints Activos</CardTitle>
            <CardDescription>Sprints en progreso</CardDescription>
          </CardHeader>
          <CardContent>
            {activeSprints.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay sprints activos</p>
            ) : (
              <div className="space-y-3">
                {activeSprints.slice(0, 5).map(sprint => (
                  <Link
                    key={sprint.id}
                    to={`/sprint/${sprint.id}`}
                    className="block p-3 rounded-lg border hover:bg-accent transition-colors"
                  >
                    <div className="font-medium">{sprint.name}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {sprint.goal}
                    </div>
                  </Link>
                ))}
              </div>
            )}
            {activeSprints.length > 0 && (
              <Button asChild variant="outline" className="w-full mt-4">
                <Link to="/sprints">Ver todos los sprints</Link>
              </Button>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Backlog Reciente</CardTitle>
            <CardDescription>Últimas tareas sin asignar</CardDescription>
          </CardHeader>
          <CardContent>
            {backlogTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground">No hay tareas en el backlog</p>
            ) : (
              <div className="space-y-3">
                {backlogTasks.slice(0, 5).map(task => (
                  <div
                    key={task.id}
                    className="p-3 rounded-lg border"
                  >
                    <div className="font-medium">{task.name}</div>
                    <div className="text-sm text-muted-foreground mt-1">
                      Asignado a: {task.assigned_to}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {backlogTasks.length > 0 && (
              <Button asChild variant="outline" className="w-full mt-4">
                <Link to="/backlog">Ver backlog completo</Link>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
