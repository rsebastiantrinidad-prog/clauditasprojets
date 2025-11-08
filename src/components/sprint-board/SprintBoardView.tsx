import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '../ui/button'
import { SprintHeader } from './SprintHeader'
import { SprintTable } from './SprintTable'
import { useSprintStore } from '../../stores/useSprintStore'
import type { SprintWithTasks } from '../../types'

export const SprintBoardView = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { fetchSprintById } = useSprintStore()
  const [sprint, setSprint] = useState<SprintWithTasks | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      loadSprint(id)
    }
  }, [id])

  const loadSprint = async (sprintId: string) => {
    setLoading(true)
    const data = await fetchSprintById(sprintId)
    setSprint(data)
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="text-muted-foreground">Cargando sprint...</div>
      </div>
    )
  }

  if (!sprint) {
    return (
      <div className="text-center py-12">
        <div className="text-muted-foreground mb-4">Sprint no encontrado</div>
        <Button onClick={() => navigate('/sprints')}>
          Volver a Sprints
        </Button>
      </div>
    )
  }

  return (
    <div>
      <Button
        variant="ghost"
        onClick={() => navigate('/sprints')}
        className="mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Volver a Sprints
      </Button>

      <SprintHeader sprint={sprint} taskCount={sprint.tasks?.length || 0} />

      <div className="bg-card rounded-lg border p-6">
        <h2 className="text-xl font-semibold mb-4">Seguimiento Diario</h2>
        <SprintTable
          tasks={sprint.tasks || []}
          sprintId={sprint.id}
          startDate={sprint.start_date}
          durationDays={sprint.duration_days}
        />
      </div>
    </div>
  )
}
