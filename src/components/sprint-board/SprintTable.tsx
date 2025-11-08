import type { TaskStatus, TaskWithStatus } from '../../types'
import { StatusCell } from './StatusCell'
import { getCurrentDayOfSprint } from '../../lib/utils'

interface SprintTableProps {
  tasks: TaskWithStatus[]
  sprintId: string
  startDate: string
  durationDays: number
}

export const SprintTable = ({ tasks, sprintId, startDate, durationDays }: SprintTableProps) => {
  const currentDay = getCurrentDayOfSprint(startDate, durationDays)
  const days = Array.from({ length: durationDays }, (_, i) => i + 1)

  const getStatusForDay = (task: TaskWithStatus, dayNumber: number): TaskStatus => {
    const status = task.daily_statuses?.find(
      ds => ds.day_number === dayNumber && ds.sprint_id === sprintId
    )
    return status?.status || 'pending'
  }

  const getDayStats = (dayNumber: number) => {
    const stats = {
      done: 0,
      in_progress: 0,
      blocked: 0,
      pending: 0,
    }

    tasks.forEach(task => {
      const status = getStatusForDay(task, dayNumber)
      stats[status]++
    })

    return stats
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No hay tareas asignadas a este sprint
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <div className="inline-block min-w-full align-middle">
        <div className="overflow-hidden border rounded-lg">
          <table className="min-w-full divide-y divide-border">
            <thead className="bg-muted/50">
              <tr>
                <th className="sticky left-0 z-20 bg-muted/50 px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r">
                  Tarea
                </th>
                <th className="sticky left-[200px] z-20 bg-muted/50 px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider border-r">
                  Asignado
                </th>
                {days.map(day => (
                  <th
                    key={day}
                    className={`px-6 py-3 text-center text-xs font-medium uppercase tracking-wider ${
                      day === currentDay ? 'bg-primary/10' : ''
                    }`}
                  >
                    Día {day}
                    {day === currentDay && (
                      <div className="text-primary text-xs mt-1">Hoy</div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-background divide-y divide-border">
              {tasks.map((task) => (
                <tr key={task.id} className="hover:bg-muted/30 transition-colors">
                  <td className="sticky left-0 z-10 bg-background px-6 py-4 whitespace-nowrap text-sm font-medium border-r">
                    <div className="max-w-[200px]">
                      <div className="truncate" title={task.name}>
                        {task.name}
                      </div>
                      {task.description && (
                        <div className="text-xs text-muted-foreground truncate" title={task.description}>
                          {task.description}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="sticky left-[200px] z-10 bg-background px-6 py-4 whitespace-nowrap text-sm text-muted-foreground border-r">
                    {task.assigned_to}
                  </td>
                  {days.map(day => (
                    <td
                      key={day}
                      className={`px-6 py-4 text-center ${
                        day === currentDay ? 'bg-primary/5' : ''
                      }`}
                    >
                      <div className="flex justify-center">
                        <StatusCell
                          taskId={task.id}
                          sprintId={sprintId}
                          dayNumber={day}
                          initialStatus={getStatusForDay(task, day)}
                          isCurrentDay={day === currentDay}
                        />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-muted/30">
              <tr>
                <td colSpan={2} className="sticky left-0 z-10 bg-muted/30 px-6 py-3 text-sm font-medium border-r">
                  Resumen
                </td>
                {days.map(day => {
                  const stats = getDayStats(day)
                  return (
                    <td key={day} className="px-2 py-3 text-center text-xs">
                      <div className="space-y-1">
                        {stats.done > 0 && (
                          <div className="text-green-600">🟢 {stats.done}</div>
                        )}
                        {stats.in_progress > 0 && (
                          <div className="text-yellow-600">🟡 {stats.in_progress}</div>
                        )}
                        {stats.blocked > 0 && (
                          <div className="text-red-600">🔴 {stats.blocked}</div>
                        )}
                        {stats.pending > 0 && (
                          <div className="text-gray-500">⚪ {stats.pending}</div>
                        )}
                      </div>
                    </td>
                  )
                })}
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}
