import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '../ui/dialog'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'
import { Select } from '../ui/select'
import type { Task } from '../../types'
import { useSprintStore } from '../../stores/useSprintStore'

const taskSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  assigned_to: z.string().min(1, 'Debe asignar la tarea a alguien'),
  description: z.string().optional(),
  sprint_id: z.string().nullable(),
})

type TaskFormData = z.infer<typeof taskSchema>

interface TaskFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: TaskFormData) => void
  task?: Task | null
}

export const TaskForm = ({ open, onOpenChange, onSubmit, task }: TaskFormProps) => {
  const { sprints, fetchSprints } = useSprintStore()

  useEffect(() => {
    if (open && sprints.length === 0) {
      fetchSprints()
    }
  }, [open, sprints.length, fetchSprints])

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: task
      ? {
          name: task.name,
          assigned_to: task.assigned_to,
          description: task.description || '',
          sprint_id: task.sprint_id,
        }
      : {
          name: '',
          assigned_to: '',
          description: '',
          sprint_id: null,
        },
  })

  const handleFormSubmit = (data: TaskFormData) => {
    onSubmit({
      ...data,
      sprint_id: data.sprint_id === '' ? null : data.sprint_id,
    })
    reset()
    onOpenChange(false)
  }

  const activeSprints = sprints.filter(s => s.status === 'active')

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogClose onClick={() => onOpenChange(false)} />
        <DialogHeader>
          <DialogTitle>{task ? 'Editar Tarea' : 'Crear Nueva Tarea'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Nombre de la Tarea *</Label>
            <Input
              id="name"
              {...register('name')}
              placeholder="Ej: Implementar login de usuarios"
            />
            {errors.name && (
              <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="assigned_to">Asignado a *</Label>
            <Input
              id="assigned_to"
              {...register('assigned_to')}
              placeholder="Ej: Juan Pérez"
            />
            {errors.assigned_to && (
              <p className="text-sm text-destructive mt-1">{errors.assigned_to.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="description">Descripción / Detalle</Label>
            <Textarea
              id="description"
              {...register('description')}
              placeholder="Detalles de la tarea..."
              rows={4}
            />
          </div>

          <div>
            <Label htmlFor="sprint_id">Sprint</Label>
            <Select
              id="sprint_id"
              {...register('sprint_id')}
              defaultValue={task?.sprint_id || ''}
            >
              <option value="">Backlog (Sin sprint)</option>
              {activeSprints.map(sprint => (
                <option key={sprint.id} value={sprint.id}>
                  {sprint.name}
                </option>
              ))}
            </Select>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              {task ? 'Guardar Cambios' : 'Crear Tarea'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
