import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '../ui/dialog'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Label } from '../ui/label'
import { Select } from '../ui/select'
import type { Sprint } from '../../types'

const sprintSchema = z.object({
  name: z.string().min(1, 'El nombre es requerido'),
  goal: z.string().min(1, 'El objetivo es requerido'),
  description: z.string().optional(),
  start_date: z.string().min(1, 'La fecha de inicio es requerida'),
  duration_days: z.number().min(1, 'La duración debe ser al menos 1 día'),
  status: z.enum(['active', 'completed', 'archived']).default('active'),
})

interface SprintFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (data: any) => void
  sprint?: Sprint | null
}

export const SprintForm = ({ open, onOpenChange, onSubmit, sprint }: SprintFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(sprintSchema) as any,
    defaultValues: sprint
      ? {
          name: sprint.name,
          goal: sprint.goal,
          description: sprint.description || '',
          start_date: sprint.start_date,
          duration_days: sprint.duration_days,
          status: sprint.status,
        }
      : {
          name: '',
          goal: '',
          description: '',
          start_date: new Date().toISOString().split('T')[0],
          duration_days: 7,
          status: 'active',
        },
  })

  const handleFormSubmit = (data: any) => {
    onSubmit(data)
    reset()
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogClose onClick={() => onOpenChange(false)} />
        <DialogHeader>
          <DialogTitle>{sprint ? 'Editar Sprint' : 'Crear Nuevo Sprint'}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Nombre del Sprint *</Label>
            <Input
              id="name"
              {...register('name')}
              placeholder="Ej: Sprint 1 - Features principales"
            />
            {errors.name && (
              <p className="text-sm text-destructive mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="goal">Objetivo del Sprint *</Label>
            <Textarea
              id="goal"
              {...register('goal')}
              placeholder="Ej: Implementar autenticación y dashboard principal"
              rows={3}
            />
            {errors.goal && (
              <p className="text-sm text-destructive mt-1">{errors.goal.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="description">Descripción / Detalle</Label>
            <Textarea
              id="description"
              {...register('description')}
              placeholder="Detalles adicionales del sprint..."
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start_date">Fecha de Inicio *</Label>
              <Input
                id="start_date"
                type="date"
                {...register('start_date')}
              />
              {errors.start_date && (
                <p className="text-sm text-destructive mt-1">{errors.start_date.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="duration_days">Duración</Label>
              <Select
                id="duration_days"
                {...register('duration_days', { valueAsNumber: true })}
              >
                <option value={7}>7 días</option>
                <option value={10}>10 días</option>
                <option value={14}>14 días</option>
              </Select>
            </div>
          </div>

          {sprint && (
            <div>
              <Label htmlFor="status">Estado</Label>
              <Select id="status" {...register('status')}>
                <option value="active">Activo</option>
                <option value="completed">Completado</option>
                <option value="archived">Archivado</option>
              </Select>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              {sprint ? 'Guardar Cambios' : 'Crear Sprint'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
