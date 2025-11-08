import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '../ui/button'
import { SprintCard } from './SprintCard'
import { SprintForm } from './SprintForm'
import { useSprintStore } from '../../stores/useSprintStore'
import type { Sprint, SprintStatus } from '../../types'
import { useToast } from '../ui/toast'

export const SprintList = () => {
  const { sprints, loading, fetchSprints, createSprint, updateSprint, deleteSprint } = useSprintStore()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingSprint, setEditingSprint] = useState<Sprint | null>(null)
  const [filter, setFilter] = useState<SprintStatus | 'all'>('all')
  const { toast } = useToast()

  useEffect(() => {
    fetchSprints()
  }, [fetchSprints])

  const handleCreateOrUpdate = async (data: any) => {
    if (editingSprint) {
      await updateSprint(editingSprint.id, data)
      toast({ title: 'Sprint actualizado', description: 'El sprint se actualizó correctamente' })
      setEditingSprint(null)
    } else {
      const newSprint = await createSprint(data)
      if (newSprint) {
        toast({ title: 'Sprint creado', description: 'El sprint se creó correctamente' })
      }
    }
    setIsFormOpen(false)
  }

  const handleEdit = (sprint: Sprint) => {
    setEditingSprint(sprint)
    setIsFormOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de eliminar este sprint? Las tareas se moverán al backlog.')) {
      await deleteSprint(id)
      toast({ title: 'Sprint eliminado', description: 'El sprint se eliminó correctamente' })
    }
  }

  const filteredSprints = filter === 'all'
    ? sprints
    : sprints.filter(s => s.status === filter)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Sprints</h1>
          <p className="text-muted-foreground mt-1">Gestiona tus sprints y planificación</p>
        </div>
        <Button onClick={() => {
          setEditingSprint(null)
          setIsFormOpen(true)
        }}>
          <Plus className="h-4 w-4 mr-2" />
          Nuevo Sprint
        </Button>
      </div>

      <div className="flex gap-2 mb-6">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
        >
          Todos
        </Button>
        <Button
          variant={filter === 'active' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('active')}
        >
          Activos
        </Button>
        <Button
          variant={filter === 'completed' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('completed')}
        >
          Completados
        </Button>
        <Button
          variant={filter === 'archived' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('archived')}
        >
          Archivados
        </Button>
      </div>

      {loading && sprints.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          Cargando sprints...
        </div>
      ) : filteredSprints.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No hay sprints para mostrar</p>
          <Button className="mt-4" onClick={() => setIsFormOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Crear tu primer Sprint
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSprints.map((sprint) => (
            <SprintCard
              key={sprint.id}
              sprint={sprint}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <SprintForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleCreateOrUpdate}
        sprint={editingSprint}
      />
    </div>
  )
}
