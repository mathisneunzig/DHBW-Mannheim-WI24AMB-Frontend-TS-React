import { Page } from '../types/entities'

interface NavBarProps {
  onNavigate: (page: Page) => void
}

function NavBar({ onNavigate }: NavBarProps) {
  return (
    <nav className="nav-bar" aria-label="Main navigation">
      <button onClick={() => onNavigate('home')}>Home</button>
      <button onClick={() => onNavigate('users')}>Users</button>
      <button onClick={() => onNavigate('teachers')}>Teachers</button>
      <button onClick={() => onNavigate('courses')}>Courses</button>
      <button onClick={() => onNavigate('imprint')}>Imprint/Contact</button>
    </nav>
  )
}

export default NavBar
