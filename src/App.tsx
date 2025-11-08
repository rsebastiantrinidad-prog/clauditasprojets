import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Dashboard } from './components/Dashboard'
import { SprintList } from './components/sprints/SprintList'
import { BacklogView } from './components/backlog/BacklogView'
import { SprintBoardView } from './components/sprint-board/SprintBoardView'
import { ToastContainer, useToast } from './components/ui/toast'

function AppContent() {
  const { toasts, dismiss } = useToast()

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="sprints" element={<SprintList />} />
            <Route path="sprint/:id" element={<SprintBoardView />} />
            <Route path="backlog" element={<BacklogView />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer toasts={toasts} onClose={dismiss} />
    </>
  )
}

function App() {
  return <AppContent />
}

export default App
