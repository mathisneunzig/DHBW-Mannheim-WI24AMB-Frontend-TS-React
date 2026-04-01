import { FormEvent, useEffect, useState } from 'react'
import { fetchJson } from '../api/fetchJson'
import { Course, Id, RegistrationLike } from '../types/entities'
import { toErrorMessage } from '../utils/errors'

function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [teachers, setTeachers] = useState<RegistrationLike[]>([])
  const [form, setForm] = useState({
    title: '',
    description: '',
    ects: 5,
    courseType: 'LECTURE',
    examType: 'WRITTEN',
    teacherId: '',
  })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function loadAll() {
    setLoading(true)
    setMessage('')
    try {
      const [courseData, teacherData] = await Promise.all([
        fetchJson<Course[]>('/courses'),
        fetchJson<RegistrationLike[]>('/teachers'),
      ])
      setCourses(courseData)
      setTeachers(teacherData)
      if (!form.teacherId && teacherData.length > 0 && teacherData[0].id) {
        setForm((prev) => ({ ...prev, teacherId: teacherData[0].id as string }))
      }
    } catch (error) {
      setMessage(`Error loading courses/teachers: ${toErrorMessage(error)}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadAll()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    try {
      await fetchJson('/courses', {
        method: 'POST',
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          ects: Number(form.ects),
          courseType: form.courseType,
          examType: form.examType,
          teacherId: form.teacherId,
          users: [],
        }),
      })
      setMessage('Course created successfully.')
      await loadAll()
    } catch (error) {
      setMessage(`Error creating course: ${toErrorMessage(error)}`)
    }
  }

  async function handleDelete(id?: Id) {
    if (!id) return
    try {
      await fetchJson(`/courses/${id}`, { method: 'DELETE' })
      setMessage('Course deleted successfully.')
      await loadAll()
    } catch (error) {
      setMessage(`Error deleting course: ${toErrorMessage(error)}`)
    }
  }

  return (
    <section>
      <h2>Courses</h2>
      <p>Use this page to test GET /courses, POST /courses, and DELETE /courses/{'{id}'}.</p>

      <form className="data-form" onSubmit={handleCreate}>
        <label>
          title
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </label>
        <label>
          description
          <input
            required
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </label>
        <label>
          ects
          <input
            required
            type="number"
            min={1}
            value={form.ects}
            onChange={(e) => setForm({ ...form, ects: Number(e.target.value) })}
          />
        </label>
        <label>
          courseType
          <input
            required
            value={form.courseType}
            onChange={(e) => setForm({ ...form, courseType: e.target.value })}
          />
        </label>
        <label>
          examType
          <input
            required
            value={form.examType}
            onChange={(e) => setForm({ ...form, examType: e.target.value })}
          />
        </label>
        <label>
          teacherId
          <select
            required
            value={form.teacherId}
            onChange={(e) => setForm({ ...form, teacherId: e.target.value })}
          >
            {teachers.length === 0 && <option value="">No teachers available</option>}
            {teachers.map((teacher) => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.firstName} {teacher.lastName} ({teacher.id})
              </option>
            ))}
          </select>
        </label>
        <button type="submit">Create Course</button>
      </form>

      <div className="actions-row">
        <button onClick={() => void loadAll()} disabled={loading}>
          {loading ? 'Loading...' : 'Reload Courses'}
        </button>
      </div>

      {message && <p className="message">{message}</p>}

      <ul className="entity-list">
        {courses.map((course) => (
          <li key={course.id || course.title}>
            <div>
              <strong>{course.title}</strong> ({course.ects} ECTS)
            </div>
            <div className="secondary">{course.description}</div>
            <div className="secondary">
              type: {course.courseType} · exam: {course.examType} · teacher: {course.teacher?.id ?? 'n/a'}
            </div>
            <div>
              <code>ID: {course.id ?? 'n/a'}</code>
            </div>
            <button onClick={() => void handleDelete(course.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CoursesPage
