import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import type { Sprint, Task, DailyStatus, TaskWithStatus, SprintWithTasks } from '../types'

interface SprintStore {
  sprints: Sprint[]
  tasks: Task[]
  dailyStatuses: DailyStatus[]
  loading: boolean
  error: string | null

  // Sprint actions
  fetchSprints: () => Promise<void>
  fetchSprintById: (id: string) => Promise<SprintWithTasks | null>
  createSprint: (sprint: Omit<Sprint, 'id' | 'created_at'>) => Promise<Sprint | null>
  updateSprint: (id: string, updates: Partial<Sprint>) => Promise<void>
  deleteSprint: (id: string) => Promise<void>

  // Task actions
  fetchTasks: () => Promise<void>
  fetchTasksBySprintId: (sprintId: string | null) => Promise<TaskWithStatus[]>
  createTask: (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => Promise<Task | null>
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>
  deleteTask: (id: string) => Promise<void>
  moveTaskToSprint: (taskId: string, sprintId: string | null, oldSprintId: string | null) => Promise<void>

  // Daily Status actions
  fetchDailyStatuses: (sprintId: string) => Promise<void>
  updateDailyStatus: (taskId: string, sprintId: string, dayNumber: number, status: 'pending' | 'done' | 'blocked' | 'in_progress') => Promise<void>
  createDailyStatusesForTask: (taskId: string, sprintId: string, durationDays: number) => Promise<void>
}

export const useSprintStore = create<SprintStore>((set, get) => ({
  sprints: [],
  tasks: [],
  dailyStatuses: [],
  loading: false,
  error: null,

  fetchSprints: async () => {
    set({ loading: true, error: null })
    try {
      const { data, error } = await supabase
        .from('sprints')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      set({ sprints: data || [], loading: false })
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  fetchSprintById: async (id: string) => {
    set({ loading: true, error: null })
    try {
      const { data: sprint, error: sprintError } = await supabase
        .from('sprints')
        .select('*')
        .eq('id', id)
        .single()

      if (sprintError) throw sprintError

      const { data: tasks, error: tasksError } = await supabase
        .from('tasks')
        .select('*')
        .eq('sprint_id', id)

      if (tasksError) throw tasksError

      const { data: statuses, error: statusesError } = await supabase
        .from('daily_status')
        .select('*')
        .eq('sprint_id', id)

      if (statusesError) throw statusesError

      const tasksWithStatus: TaskWithStatus[] = (tasks || []).map(task => ({
        ...task,
        daily_statuses: (statuses || []).filter(s => s.task_id === task.id)
      }))

      set({ loading: false })
      return { ...sprint, tasks: tasksWithStatus }
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
      return null
    }
  },

  createSprint: async (sprint) => {
    set({ loading: true, error: null })
    try {
      const { data, error } = await supabase
        .from('sprints')
        .insert([sprint])
        .select()
        .single()

      if (error) throw error

      set(state => ({
        sprints: [data, ...state.sprints],
        loading: false
      }))

      return data
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
      return null
    }
  },

  updateSprint: async (id, updates) => {
    set({ loading: true, error: null })
    try {
      const { error } = await supabase
        .from('sprints')
        .update(updates)
        .eq('id', id)

      if (error) throw error

      set(state => ({
        sprints: state.sprints.map(s => s.id === id ? { ...s, ...updates } : s),
        loading: false
      }))
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  deleteSprint: async (id) => {
    set({ loading: true, error: null })
    try {
      // First, set all tasks' sprint_id to null
      await supabase
        .from('tasks')
        .update({ sprint_id: null })
        .eq('sprint_id', id)

      const { error } = await supabase
        .from('sprints')
        .delete()
        .eq('id', id)

      if (error) throw error

      set(state => ({
        sprints: state.sprints.filter(s => s.id !== id),
        loading: false
      }))
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  fetchTasks: async () => {
    set({ loading: true, error: null })
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      set({ tasks: data || [], loading: false })
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  fetchTasksBySprintId: async (sprintId) => {
    set({ loading: true, error: null })
    try {
      const query = supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false })

      if (sprintId === null) {
        query.is('sprint_id', null)
      } else {
        query.eq('sprint_id', sprintId)
      }

      const { data, error } = await query

      if (error) throw error
      set({ loading: false })
      return data || []
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
      return []
    }
  },

  createTask: async (task) => {
    set({ loading: true, error: null })
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([task])
        .select()
        .single()

      if (error) throw error

      set(state => ({
        tasks: [data, ...state.tasks],
        loading: false
      }))

      // If task is assigned to a sprint, create daily statuses
      if (data.sprint_id) {
        const { data: sprint } = await supabase
          .from('sprints')
          .select('duration_days')
          .eq('id', data.sprint_id)
          .single()

        if (sprint) {
          await get().createDailyStatusesForTask(data.id, data.sprint_id, sprint.duration_days)
        }
      }

      return data
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
      return null
    }
  },

  updateTask: async (id, updates) => {
    set({ loading: true, error: null })
    try {
      const { error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', id)

      if (error) throw error

      set(state => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, ...updates } : t),
        loading: false
      }))
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  deleteTask: async (id) => {
    set({ loading: true, error: null })
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id)

      if (error) throw error

      set(state => ({
        tasks: state.tasks.filter(t => t.id !== id),
        loading: false
      }))
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  moveTaskToSprint: async (taskId, sprintId, oldSprintId) => {
    set({ loading: true, error: null })
    try {
      // Delete old daily statuses if task was in a sprint
      if (oldSprintId) {
        await supabase
          .from('daily_status')
          .delete()
          .eq('task_id', taskId)
          .eq('sprint_id', oldSprintId)
      }

      // Update task
      const { error: updateError } = await supabase
        .from('tasks')
        .update({ sprint_id: sprintId })
        .eq('id', taskId)

      if (updateError) throw updateError

      // Create new daily statuses if moving to a sprint
      if (sprintId) {
        const { data: sprint } = await supabase
          .from('sprints')
          .select('duration_days')
          .eq('id', sprintId)
          .single()

        if (sprint) {
          await get().createDailyStatusesForTask(taskId, sprintId, sprint.duration_days)
        }
      }

      set(state => ({
        tasks: state.tasks.map(t => t.id === taskId ? { ...t, sprint_id: sprintId } : t),
        loading: false
      }))
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  fetchDailyStatuses: async (sprintId) => {
    set({ loading: true, error: null })
    try {
      const { data, error } = await supabase
        .from('daily_status')
        .select('*')
        .eq('sprint_id', sprintId)

      if (error) throw error
      set({ dailyStatuses: data || [], loading: false })
    } catch (error) {
      set({ error: (error as Error).message, loading: false })
    }
  },

  updateDailyStatus: async (taskId, sprintId, dayNumber, status) => {
    try {
      const { error } = await supabase
        .from('daily_status')
        .upsert({
          task_id: taskId,
          sprint_id: sprintId,
          day_number: dayNumber,
          status
        }, {
          onConflict: 'task_id,sprint_id,day_number'
        })

      if (error) throw error

      set(state => {
        const existingIndex = state.dailyStatuses.findIndex(
          ds => ds.task_id === taskId && ds.sprint_id === sprintId && ds.day_number === dayNumber
        )

        if (existingIndex >= 0) {
          const newStatuses = [...state.dailyStatuses]
          newStatuses[existingIndex] = {
            ...newStatuses[existingIndex],
            status,
            updated_at: new Date().toISOString()
          }
          return { dailyStatuses: newStatuses }
        } else {
          return {
            dailyStatuses: [
              ...state.dailyStatuses,
              {
                id: crypto.randomUUID(),
                task_id: taskId,
                sprint_id: sprintId,
                day_number: dayNumber,
                status,
                updated_at: new Date().toISOString()
              }
            ]
          }
        }
      })
    } catch (error) {
      set({ error: (error as Error).message })
    }
  },

  createDailyStatusesForTask: async (taskId, sprintId, durationDays) => {
    try {
      const statuses = Array.from({ length: durationDays }, (_, i) => ({
        task_id: taskId,
        sprint_id: sprintId,
        day_number: i + 1,
        status: 'pending' as const
      }))

      const { error } = await supabase
        .from('daily_status')
        .insert(statuses)

      if (error) throw error
    } catch (error) {
      set({ error: (error as Error).message })
    }
  }
}))
