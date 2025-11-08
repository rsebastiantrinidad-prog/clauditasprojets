import { useState } from 'react'
import { motion } from 'framer-motion'
import type { TaskStatus } from '../../types'
import { STATUS_EMOJI, STATUS_LABEL, STATUS_CYCLE } from '../../types'
import { useSprintStore } from '../../stores/useSprintStore'

interface StatusCellProps {
  taskId: string
  sprintId: string
  dayNumber: number
  initialStatus: TaskStatus
  isCurrentDay?: boolean
}

export const StatusCell = ({ taskId, sprintId, dayNumber, initialStatus, isCurrentDay }: StatusCellProps) => {
  const [status, setStatus] = useState<TaskStatus>(initialStatus)
  const [isSaving, setIsSaving] = useState(false)
  const { updateDailyStatus } = useSprintStore()

  const handleClick = async () => {
    const currentIndex = STATUS_CYCLE.indexOf(status)
    const nextIndex = (currentIndex + 1) % STATUS_CYCLE.length
    const newStatus = STATUS_CYCLE[nextIndex]

    setStatus(newStatus)
    setIsSaving(true)

    await updateDailyStatus(taskId, sprintId, dayNumber, newStatus)

    setTimeout(() => setIsSaving(false), 500)
  }

  return (
    <div className="relative group">
      <motion.button
        onClick={handleClick}
        className={`
          w-12 h-12 rounded-lg flex items-center justify-center text-2xl
          hover:scale-110 transition-all cursor-pointer
          ${isCurrentDay ? 'ring-2 ring-primary ring-offset-2' : ''}
        `}
        whileTap={{ scale: 0.9 }}
        title={STATUS_LABEL[status]}
      >
        {STATUS_EMOJI[status]}
      </motion.button>

      {isSaving && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-green-600 whitespace-nowrap"
        >
          ✓ Guardado
        </motion.div>
      )}

      <div className="absolute hidden group-hover:block bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-xs rounded whitespace-nowrap z-10">
        {STATUS_LABEL[status]}
      </div>
    </div>
  )
}
