import { useState } from 'react'
import './App.css'
import NavBar from './components/NavBar'
import CoursesPage from './pages/CoursesPage'
import EntityPage from './pages/EntityPage'
import HomePage from './pages/HomePage'
import ImprintPage from './pages/ImprintPage'
import { Page } from './types/entities'

function App() {
  const [page, setPage] = useState<Page>('home')

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Demo Frontend API Playground</h1>
        <p>Test your backend endpoints for Users, Teachers, and Courses.</p>
      </header>

      <NavBar onNavigate={setPage} />

      <main className="page-content">
        {page === 'home' && <HomePage />}
        {page === 'users' && <EntityPage kind="users" />}
        {page === 'teachers' && <EntityPage kind="teachers" />}
        {page === 'courses' && <CoursesPage />}
        {page === 'imprint' && <ImprintPage />}
      </main>
    </div>
  )
}

export default App
