import { ArrowLeft, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CrewForm from '../components/CrewForm'
import { useCrewMember } from '../hooks/useCrewMember'
import { deleteCrewMember, updateCrewMember } from '../services/crewService'

function EditCrewmate() {
  const { id } = useParams()
  const { member, loading, error: loadError } = useCrewMember(id)
  const [values, setValues] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (member) setValues(member)
  }, [member])

  async function handleSubmit(event) {
    event.preventDefault()
    if (!values.name.trim()) return setError('Crewmate name cannot be empty.')
    try {
      setSubmitting(true)
      await updateCrewMember(id, { ...values, name: values.name.trim() })
      navigate('/gallery')
    } catch {
      setError('Changes could not be saved. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDelete() {
    try {
      setSubmitting(true)
      await deleteCrewMember(id)
      navigate('/gallery')
    } catch {
      setError('This crewmate could not be deleted.')
      setSubmitting(false)
    }
  }

  if (loading) return <main className="content-page"><div className="state-panel">Loading update form...</div></main>
  if (loadError || !values) return <main className="content-page"><div className="state-panel error-state">{loadError || 'Crewmate not found.'}</div></main>

  return (
    <main className="content-page">
      <Link className="back-link" to={`/crew/${id}`}><ArrowLeft size={17} /> Back to details</Link>
      <header className="page-header split-header"><div><p className="eyebrow">Update crew record</p><h1>Edit {member.name}</h1><p>Current values are loaded below. Save to reflect changes throughout the app.</p></div></header>
      <CrewForm values={values} onChange={setValues} onSubmit={handleSubmit} submitting={submitting} submitLabel="Save changes" error={error} />
      <section className="danger-zone">
        <div><h2>Remove crewmate</h2><p>Deleting this record permanently removes it from the gallery.</p></div>
        {confirmDelete ? (
          <div className="delete-confirm"><span>Delete {member.name}?</span><button type="button" onClick={() => setConfirmDelete(false)}>Cancel</button><button className="danger-button" type="button" onClick={handleDelete} disabled={submitting}>Confirm delete</button></div>
        ) : (
          <button className="danger-button" type="button" onClick={() => setConfirmDelete(true)}><Trash2 size={17} /> Delete crewmate</button>
        )}
      </section>
    </main>
  )
}

export default EditCrewmate
