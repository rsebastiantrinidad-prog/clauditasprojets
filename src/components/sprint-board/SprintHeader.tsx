import { useState } from 'react'
import { Calendar, Target, ChevronDown, ChevronUp } from 'lucide-react'
import type { Sprint } from '../../types'
import { formatShortDate, getCurrentDayOfSprint } from '../../lib/utils'
import { motion, AnimatePresence } from 'framer-motion'

interface SprintHeaderProps {
  sprint: Sprint
  taskCount: number
}

export const SprintHeader = ({ sprint, taskCount }: SprintHeaderProps) => {
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false)
  const currentDay = getCurrentDayOfSprint(sprint.start_date, sprint.duration_days)
  const endDate = new Date(sprint.start_date)
  endDate.setDate(endDate.getDate() + sprint.duration_days - 1)

  const progress = currentDay ? (currentDay / sprint.duration_days) * 100 : 0

  return (
    <div className="bg-card rounded-lg border p-6 mb-8">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{sprint.name}</h1>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Target className="h-5 w-5" />
            <p className="text-lg">{sprint.goal}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Estado</div>
          <div className="text-lg font-medium capitalize">{sprint.status}</div>
        </div>
      </div>

      {sprint.description && (
        <div className="mb-4">
          <button
            onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {isDescriptionExpanded ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
            Descripción
          </button>
          <AnimatePresence>
            {isDescriptionExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <p className="mt-2 text-sm text-muted-foreground">
                  {sprint.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-muted-foreground" />
          <div>
            <div className="text-sm text-muted-foreground">Fechas</div>
            <div className="font-medium">
              {formatShortDate(sprint.start_date)} - {formatShortDate(endDate)}
            </div>
          </div>
        </div>

        <div>
          <div className="text-sm text-muted-foreground">Duración</div>
          <div className="font-medium">{sprint.duration_days} días</div>
        </div>

        <div>
          <div className="text-sm text-muted-foreground">Tareas</div>
          <div className="font-medium">{taskCount} tarea{taskCount !== 1 ? 's' : ''}</div>
        </div>
      </div>

      {currentDay && (
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-sm font-medium">
              Día {currentDay} de {sprint.duration_days}
            </div>
            <div className="text-sm text-muted-foreground">
              {Math.round(progress)}% completado
            </div>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <motion.div
              className="bg-primary h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
