import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '../ui/button'
import { TaskCard } from './TaskCard'
import { TaskForm } from './TaskForm'
import { useSprintStore } from '../../stores/useSprintStore'
import type { Task } from '../../types'
import { useToast } from '../ui/toast'

export const BacklogView = () => {
  const { fetchTasksBySprintId, createTask, updateTask, deleteTask, fetchSprints } = useSprintStore()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const { toast } = useToast()

  useEffect(() => {
    loadBacklogTasks()
    fetchSprints()
  }, [])

  const loadBacklogTasks = async () => {
    setLoading(true)
    const backlogTasks = await fetchTasksBySprintId(null)
    setTasks(backlogTasks)
    setLoading(false)
  }

  const handleCreateOrUpdate = async (data: any) => {
    if (editingTask) {
      await updateTask(editingTask.id, data)
      toast({ title: 'Tarea actualizada', description: 'La tarea se actualizó correctamente' })
      setEditingTask(null)
    } else {
      const newTask = await createTask(data)
      if (newTask) {
        toast({ title: 'Tarea creada', description: 'La tarea se creó correctamente' })
      }
    }
    setIsFormOpen(false)
    loadBacklogTasks()
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setIsFormOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta tarea?')) {
      await deleteTask(id)
      toast({ title: 'Tarea eliminada', description: 'La tarea se eliminó correctamente' })
      loadBacklogTasks()
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Backlog</h1>
          <p className="text-muted-foreground mt-1">Tareas sin asignar a sprints</p>
        </div>
        <Button onClick={() => {
          setEditingTask(null)
          setIsFormOpen(true)
        }}>
          <Plus className="h-4 w-4 mr-2" />
          Nueva Tarea
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-muted-foreground">
          Cargando tareas...
        </div>
      ) : tasks.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No hay tareas en el backlog</p>
          <Button className="mt-4" onClick={() => setIsFormOpen(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Crear tu primera Tarea
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <TaskForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={handleCreateOrUpdate}
        task={editingTask}
      />
    </div>
  )
}
