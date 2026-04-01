import { FormEvent, useEffect, useMemo, useState } from 'react'
import { fetchJson } from '../api/fetchJson'
import { emptyRegistration } from '../constants/api'
import { RegistrationLike, Id } from '../types/entities'
import { toErrorMessage } from '../utils/errors'

interface EntityPageProps {
  kind: 'users' | 'teachers'
}

function EntityPage({ kind }: EntityPageProps) {
  const [items, setItems] = useState<RegistrationLike[]>([])
  const [form, setForm] = useState<RegistrationLike>(emptyRegistration)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const singular = useMemo(() => (kind === 'users' ? 'User' : 'Teacher'), [kind])

  async function loadItems() {
    setLoading(true)
    setMessage('')
    try {
      const data = await fetchJson<RegistrationLike[]>(`/${kind}`)
      setItems(data)
    } catch (error) {
      setMessage(`Error loading ${kind}: ${toErrorMessage(error)}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadItems()
  }, [kind])

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    try {
      await fetchJson(`/${kind}`, { // localhost:8080/users
        method: 'POST',
        body: JSON.stringify(form),
      })
      setForm(emptyRegistration)
      setMessage(`${singular} created successfully.`)
      await loadItems()
    } catch (error) {
      setMessage(`Error creating ${singular.toLowerCase()}: ${toErrorMessage(error)}`)
    }
  }

  async function handleDelete(id?: Id) {
    if (!id) return
    setMessage('')
    try {
      await fetchJson(`/${kind}/${id}`, { method: 'DELETE' })
      setMessage(`${singular} deleted successfully.`)
      await loadItems()
    } catch (error) {
      setMessage(`Error deleting ${singular.toLowerCase()}: ${toErrorMessage(error)}`)
    }
  }

  return (
    <section>
      <h2>{singular}s</h2>
      <p>Use this page to test GET /{kind}, POST /{kind}, and DELETE /{kind}/{'{id}'}.</p>

      <form className="data-form" onSubmit={handleCreate}>
        {Object.keys(emptyRegistration).map((key) => (
          <label key={key}>
            {key}
            <input
              required
              value={form[key as keyof RegistrationLike] as string}
              onChange={(event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))}
            />
          </label>
        ))}
        <button type="submit">Create {singular}</button>
      </form>

      <div className="actions-row">
        <button onClick={() => void loadItems()} disabled={loading}>
          {loading ? 'Loading...' : `Reload ${singular}s`}
        </button>
      </div>

      {message && <p className="message">{message}</p>}

      <ul className="entity-list">
        {items.map((item) => (
          <li key={item.id || item.email}>
            <div>
              <strong>
                {item.firstName} {item.lastName}
              </strong>{' '}
              ({item.userName}) — {item.email}
            </div>
            <div className="secondary">
              {item.street} {item.houseNr}, {item.zipCode} {item.city}, {item.country} · {item.phoneNr}
            </div>
            <div>
              <code>ID: {item.id ?? 'n/a'}</code>
            </div>
            <button onClick={() => void handleDelete(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default EntityPage
