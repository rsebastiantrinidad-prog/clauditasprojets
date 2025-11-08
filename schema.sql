-- Sprint Management Application - Database Schema
-- Supabase PostgreSQL Schema

-- Tabla de sprints
CREATE TABLE sprints (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  goal TEXT NOT NULL,
  description TEXT,
  start_date DATE NOT NULL,
  duration_days INTEGER NOT NULL DEFAULT 7,
  status TEXT NOT NULL DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT valid_status CHECK (status IN ('active', 'completed', 'archived'))
);

-- Tabla de tareas
CREATE TABLE tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  assigned_to TEXT NOT NULL,
  description TEXT,
  sprint_id UUID REFERENCES sprints(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabla de estados diarios
CREATE TABLE daily_status (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  sprint_id UUID NOT NULL REFERENCES sprints(id) ON DELETE CASCADE,
  day_number INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  CONSTRAINT valid_status CHECK (status IN ('pending', 'done', 'blocked', 'in_progress')),
  CONSTRAINT unique_task_day UNIQUE(task_id, sprint_id, day_number)
);

-- Índices para performance
CREATE INDEX idx_tasks_sprint ON tasks(sprint_id);
CREATE INDEX idx_daily_status_task ON daily_status(task_id);
CREATE INDEX idx_daily_status_sprint ON daily_status(sprint_id);
CREATE INDEX idx_sprints_status ON sprints(status);
CREATE INDEX idx_daily_status_lookup ON daily_status(task_id, sprint_id, day_number);

-- RLS Policies (Row Level Security)
ALTER TABLE sprints ENABLE ROW LEVEL SECURITY;
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_status ENABLE ROW LEVEL SECURITY;

-- Políticas públicas para desarrollo (ajustar en producción)
CREATE POLICY "Enable read access for all users" ON sprints FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON sprints FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update access for all users" ON sprints FOR UPDATE USING (true);
CREATE POLICY "Enable delete access for all users" ON sprints FOR DELETE USING (true);

CREATE POLICY "Enable read access for all users" ON tasks FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON tasks FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update access for all users" ON tasks FOR UPDATE USING (true);
CREATE POLICY "Enable delete access for all users" ON tasks FOR DELETE USING (true);

CREATE POLICY "Enable read access for all users" ON daily_status FOR SELECT USING (true);
CREATE POLICY "Enable insert access for all users" ON daily_status FOR INSERT WITH CHECK (true);
CREATE POLICY "Enable update access for all users" ON daily_status FOR UPDATE USING (true);
CREATE POLICY "Enable delete access for all users" ON daily_status FOR DELETE USING (true);

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para actualizar updated_at en tasks
CREATE TRIGGER update_tasks_updated_at BEFORE UPDATE ON tasks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Trigger para actualizar updated_at en daily_status
CREATE TRIGGER update_daily_status_updated_at BEFORE UPDATE ON daily_status
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
