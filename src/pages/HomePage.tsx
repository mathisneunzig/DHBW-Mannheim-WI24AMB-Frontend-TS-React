import { API_BASE_URL } from '../constants/api'

function HomePage() {
  return (
    <section>
      <h2>Home</h2>
      <p>
        This single-page frontend gives you a straightforward way to test CRUD-like backend REST
        endpoints:
      </p>
      <ul>
        <li>List all entities via GET</li>
        <li>Create new entities via POST</li>
        <li>Delete entities via DELETE</li>
      </ul>
      <p>
        Configure your backend URL with <code>VITE_API_BASE_URL</code>. Current value:{' '}
        <strong>{API_BASE_URL}</strong>
      </p>
    </section>
  )
}

export default HomePage
