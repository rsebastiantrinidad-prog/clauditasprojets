# Sprint Management Application

Aplicación profesional de gestión de sprints con seguimiento diario de estado de tareas, construida con React, TypeScript, Tailwind CSS y Supabase.

![Sprint Manager](https://img.shields.io/badge/React-18+-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-blue)
![Supabase](https://img.shields.io/badge/Supabase-Latest-green)

## Características

- ✅ Gestión completa de sprints (crear, editar, eliminar)
- ✅ Gestión de tareas con backlog
- ✅ Tabla de seguimiento diario con estados interactivos
- ✅ Cambio de estados cíclico con emojis (⚪ → 🟢 → 🟡 → 🔴)
- ✅ Auto-guardado de cambios
- ✅ Interfaz responsive y mobile-friendly
- ✅ Animaciones fluidas con Framer Motion
- ✅ Dashboard con estadísticas
- ✅ Drag & drop para mover tareas entre sprints

## Stack Tecnológico

- **Frontend Framework**: React 18+ con Vite
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS + componentes personalizados
- **Base de datos**: Supabase (PostgreSQL)
- **Estado Global**: Zustand
- **Routing**: React Router v6
- **Formularios**: React Hook Form + Zod
- **Animaciones**: Framer Motion
- **Iconos**: Lucide React
- **Drag & Drop**: @dnd-kit

## Modelo de Datos

### Sprints
- `id`: UUID (PK)
- `name`: Nombre del sprint
- `goal`: Objetivo principal
- `description`: Descripción detallada
- `start_date`: Fecha de inicio
- `duration_days`: Duración en días (7, 10, 14)
- `status`: 'active', 'completed', 'archived'
- `created_at`: Timestamp de creación

### Tasks
- `id`: UUID (PK)
- `name`: Nombre de la tarea
- `assigned_to`: Persona asignada
- `description`: Detalle de la tarea
- `sprint_id`: FK a sprints (null = backlog)
- `created_at`: Timestamp de creación
- `updated_at`: Timestamp de última actualización

### Daily Status
- `id`: UUID (PK)
- `task_id`: FK a tasks
- `sprint_id`: FK a sprints
- `day_number`: Día del sprint (1 a N)
- `status`: 'pending', 'done', 'blocked', 'in_progress'
- `updated_at`: Timestamp de última actualización

## Instalación

### Prerrequisitos

- Node.js 18+ y npm
- Cuenta de Supabase (gratuita)

### Pasos

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd sprint-management-app
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar Supabase**

   a. Crea un nuevo proyecto en [Supabase](https://supabase.com)

   b. En el panel de Supabase, ve a SQL Editor y ejecuta el script `schema.sql`

   c. Copia las credenciales de tu proyecto:
      - Project URL
      - Anon Key (pública)

4. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```

   Edita `.env` y añade tus credenciales:
   ```env
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-anon-key-aqui
   ```

5. **Ejecutar la aplicación**
   ```bash
   npm run dev
   ```

   La aplicación estará disponible en `http://localhost:5173`

## Estructura del Proyecto

```
src/
├── components/
│   ├── ui/                    # Componentes UI base
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   └── ...
│   ├── layout/                # Componentes de layout
│   │   ├── Layout.tsx
│   │   └── Sidebar.tsx
│   ├── sprints/               # Gestión de sprints
│   │   ├── SprintList.tsx
│   │   ├── SprintForm.tsx
│   │   └── SprintCard.tsx
│   ├── backlog/               # Gestión de backlog
│   │   ├── BacklogView.tsx
│   │   ├── TaskCard.tsx
│   │   └── TaskForm.tsx
│   ├── sprint-board/          # Tabla de seguimiento
│   │   ├── SprintBoardView.tsx
│   │   ├── SprintTable.tsx
│   │   ├── StatusCell.tsx
│   │   └── SprintHeader.tsx
│   └── Dashboard.tsx          # Dashboard principal
├── lib/
│   ├── supabase.ts           # Cliente de Supabase
│   └── utils.ts              # Utilidades
├── stores/
│   └── useSprintStore.ts     # Estado global
├── types/
│   ├── index.ts              # Tipos de la aplicación
│   └── database.types.ts     # Tipos de la base de datos
├── App.tsx                   # Configuración de rutas
└── main.tsx                  # Punto de entrada
```

## Uso de la Aplicación

### 1. Crear un Sprint

1. Ve a la sección "Sprints"
2. Haz clic en "Nuevo Sprint"
3. Completa el formulario:
   - Nombre del sprint
   - Objetivo
   - Descripción (opcional)
   - Fecha de inicio
   - Duración (7, 10 o 14 días)
4. Guarda el sprint

### 2. Crear Tareas

1. Ve a "Backlog"
2. Haz clic en "Nueva Tarea"
3. Completa:
   - Nombre de la tarea
   - Asignado a
   - Descripción (opcional)
   - Sprint (o déjalo en Backlog)

### 3. Asignar Tareas a Sprints

Desde el backlog o al editar una tarea, selecciona el sprint en el dropdown.

### 4. Seguimiento Diario

1. Haz clic en "Ver Sprint" en cualquier sprint
2. Verás una tabla con:
   - Columnas: Tarea, Asignado, Día 1, Día 2, ... Día N
   - Cada celda tiene un emoji de estado
3. Haz clic en un emoji para cambiar el estado:
   - ⚪ Pendiente
   - 🟢 Completado
   - 🟡 En progreso
   - 🔴 Bloqueado
4. Los cambios se guardan automáticamente

### 5. Completar un Sprint

1. Edita el sprint
2. Cambia el estado a "completed"
3. Las tareas no completadas se pueden mover al backlog manualmente

## Estados de Tareas

| Emoji | Estado | Descripción |
|-------|--------|-------------|
| ⚪ | Pendiente | Tarea no iniciada |
| 🟢 | Completado | Tarea finalizada |
| 🟡 | En progreso | Tarea en desarrollo |
| 🔴 | Bloqueado | Tarea bloqueada |

## Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## Arquitectura

### Estado Global (Zustand)

El store principal (`useSprintStore`) maneja:
- CRUD de sprints
- CRUD de tareas
- Actualización de estados diarios
- Movimiento de tareas entre sprints

### Base de Datos

Todas las operaciones son en tiempo real con Supabase:
- Queries optimizadas con índices
- Row Level Security (RLS) configurado
- Triggers para `updated_at` automático

### Validación de Formularios

Usando React Hook Form + Zod para:
- Validación en tiempo real
- Mensajes de error descriptivos
- Type safety completo

## Rendimiento

- Bundle size: < 600KB gzipped
- Lazy loading de rutas
- Optimistic UI updates
- Debouncing en búsquedas
- Memoización de componentes costosos

## Responsive Design

Breakpoints:
- `sm`: 640px (móviles)
- `md`: 768px (tablets)
- `lg`: 1024px (laptops)
- `xl`: 1280px (desktop)

La tabla de seguimiento se convierte en cards en móviles para mejor UX.

## Seguridad

- Variables de entorno para credenciales
- RLS (Row Level Security) en Supabase
- Validación de inputs
- Sanitización de datos
- HTTPS obligatorio en producción

## Despliegue

### Vercel / Netlify

1. Conecta tu repositorio
2. Configura las variables de entorno
3. Deploy automático

### Build manual

```bash
npm run build
# Los archivos estarán en /dist
```

## Troubleshooting

### Error: Missing Supabase environment variables
- Verifica que `.env` existe y tiene las variables correctas
- Reinicia el servidor de desarrollo

### Error al ejecutar schema.sql
- Asegúrate de ejecutar todo el script completo
- Verifica que las extensiones de PostgreSQL estén habilitadas

### Estados no se guardan
- Verifica la conexión a Supabase
- Revisa las políticas RLS en el dashboard de Supabase

## Futuras Mejoras

- [ ] Autenticación de usuarios
- [ ] Reportes y gráficas
- [ ] Export a Excel/PDF
- [ ] Notificaciones
- [ ] Comentarios en tareas
- [ ] Historial de cambios
- [ ] Dark mode persistente
- [ ] Plantillas de sprints
- [ ] Integración con Jira/GitHub

## Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

MIT

## Soporte

Si encuentras algún problema o tienes sugerencias, abre un issue en GitHub.

## Autor

Desarrollado con ❤️ usando React y Supabase

---

**¡Disfruta gestionando tus sprints! 🚀**
