export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      sprints: {
        Row: {
          id: string
          name: string
          goal: string
          description: string | null
          start_date: string
          duration_days: number
          status: 'active' | 'completed' | 'archived'
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          goal: string
          description?: string | null
          start_date: string
          duration_days?: number
          status?: 'active' | 'completed' | 'archived'
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          goal?: string
          description?: string | null
          start_date?: string
          duration_days?: number
          status?: 'active' | 'completed' | 'archived'
          created_at?: string
        }
      }
      tasks: {
        Row: {
          id: string
          name: string
          assigned_to: string
          description: string | null
          sprint_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          assigned_to: string
          description?: string | null
          sprint_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          assigned_to?: string
          description?: string | null
          sprint_id?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      daily_status: {
        Row: {
          id: string
          task_id: string
          sprint_id: string
          day_number: number
          status: 'pending' | 'done' | 'blocked' | 'in_progress'
          updated_at: string
        }
        Insert: {
          id?: string
          task_id: string
          sprint_id: string
          day_number: number
          status?: 'pending' | 'done' | 'blocked' | 'in_progress'
          updated_at?: string
        }
        Update: {
          id?: string
          task_id?: string
          sprint_id?: string
          day_number?: number
          status?: 'pending' | 'done' | 'blocked' | 'in_progress'
          updated_at?: string
        }
      }
    }
  }
}
