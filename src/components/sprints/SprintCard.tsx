import { Link } from 'react-router-dom'
import { Calendar, Target, Trash2, Edit } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../ui/card'
import { Button } from '../ui/button'
import type { Sprint } from '../../types'
import { SPRINT_STATUS_COLOR } from '../../types'
import { formatShortDate, getCurrentDayOfSprint } from '../../lib/utils'
import { motion } from 'framer-motion'

interface SprintCardProps {
  sprint: Sprint
  onEdit: (sprint: Sprint) => void
  onDelete: (id: string) => void
}

export const SprintCard = ({ sprint, onEdit, onDelete }: SprintCardProps) => {
  const currentDay = getCurrentDayOfSprint(sprint.start_date, sprint.duration_days)
  const endDate = new Date(sprint.start_date)
  endDate.setDate(endDate.getDate() + sprint.duration_days - 1)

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
              <div className="flex items-center gap-2 mb-2">
                <CardTitle className="text-xl">{sprint.name}</CardTitle>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${SPRINT_STATUS_COLOR[sprint.status]}`}>
                  {sprint.status}
                </span>
              </div>
              <CardDescription className="flex items-center gap-2">
                <Target className="h-4 w-4" />
                {sprint.goal}
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {sprint.description && (
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {sprint.description}
            </p>
          )}

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{formatShortDate(sprint.start_date)} - {formatShortDate(endDate)}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-medium">{sprint.duration_days} días</span>
            </div>
          </div>

          {currentDay && (
            <div className="mt-3 text-sm font-medium text-primary">
              Día {currentDay} de {sprint.duration_days}
            </div>
          )}
        </CardContent>

        <CardFooter className="flex gap-2">
          <Button asChild variant="default" className="flex-1">
            <Link to={`/sprint/${sprint.id}`}>Ver Sprint</Link>
          </Button>
          <Button variant="outline" size="icon" onClick={() => onEdit(sprint)}>
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => onDelete(sprint.id)}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  )
}
