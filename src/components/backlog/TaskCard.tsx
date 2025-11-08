import { User, Trash2, Edit } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import { Select } from '../ui/select'
import type { Task } from '../../types'
import { motion } from 'framer-motion'
import { useSprintStore } from '../../stores/useSprintStore'
import { useState } from 'react'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  showSprintMove?: boolean
}

export const TaskCard = ({ task, onEdit, onDelete, showSprintMove = true }: TaskCardProps) => {
  const { sprints, moveTaskToSprint } = useSprintStore()
  const [isMoving, setIsMoving] = useState(false)

  const handleSprintChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSprintId = e.target.value || null
    setIsMoving(true)
    await moveTaskToSprint(task.id, newSprintId, task.sprint_id)
    setIsMoving(false)
  }

  const activeSprints = sprints.filter(s => s.status === 'active')

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg">{task.name}</CardTitle>
              <CardDescription className="flex items-center gap-2 mt-2">
                <User className="h-4 w-4" />
                {task.assigned_to}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        {task.description && (
          <CardContent>
            <p className="text-sm text-muted-foreground line-clamp-3">
              {task.description}
            </p>
          </CardContent>
        )}

        <CardFooter className="flex flex-col gap-2">
          {showSprintMove && (
            <div className="w-full">
              <label className="text-xs text-muted-foreground mb-1 block">
                Mover a Sprint
              </label>
              <Select
                value={task.sprint_id || ''}
                onChange={handleSprintChange}
                disabled={isMoving}
              >
                <option value="">Backlog</option>
                {activeSprints.map(sprint => (
                  <option key={sprint.id} value={sprint.id}>
                    {sprint.name}
                  </option>
                ))}
              </Select>
            </div>
          )}

          <div className="flex gap-2 w-full">
            <Button variant="outline" size="sm" className="flex-1" onClick={() => onEdit(task)}>
              <Edit className="h-4 w-4 mr-2" />
              Editar
            </Button>
            <Button variant="outline" size="sm" onClick={() => onDelete(task.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
