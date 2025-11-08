export type SprintStatus = 'active' | 'completed' | 'archived'
export type TaskStatus = 'pending' | 'done' | 'blocked' | 'in_progress'

export interface Sprint {
  id: string
  name: string
  goal: string
  description: string | null
  start_date: string
  duration_days: number
  status: SprintStatus
  created_at: string
}

export interface Task {
  id: string
  name: string
  assigned_to: string
  description: string | null
  sprint_id: string | null
  created_at: string
  updated_at: string
}

export interface DailyStatus {
  id: string
  task_id: string
  sprint_id: string
  day_number: number
  status: TaskStatus
  updated_at: string
}

export interface TaskWithStatus extends Task {
  daily_statuses?: DailyStatus[]
}

export interface SprintWithTasks extends Sprint {
  tasks?: TaskWithStatus[]
}

export const STATUS_EMOJI: Record<TaskStatus, string> = {
  pending: '⚪',
  done: '🟢',
  in_progress: '🟡',
  blocked: '🔴',
}

export const STATUS_LABEL: Record<TaskStatus, string> = {
  pending: 'Pendiente',
  done: 'Completado',
  in_progress: 'En progreso',
  blocked: 'Bloqueado',
}

export const STATUS_COLOR: Record<TaskStatus, string> = {
  pending: 'bg-gray-200 text-gray-700',
  done: 'bg-green-500 text-white',
  in_progress: 'bg-yellow-500 text-white',
  blocked: 'bg-red-500 text-white',
}

export const SPRINT_STATUS_COLOR: Record<SprintStatus, string> = {
  active: 'bg-blue-100 text-blue-800 border-blue-300',
  completed: 'bg-green-100 text-green-800 border-green-300',
  archived: 'bg-gray-100 text-gray-800 border-gray-300',
}

export const STATUS_CYCLE: TaskStatus[] = ['pending', 'done', 'in_progress', 'blocked']
