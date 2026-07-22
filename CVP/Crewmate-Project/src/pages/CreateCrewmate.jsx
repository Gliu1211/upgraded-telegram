import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CrewForm from '../components/CrewForm'
import { defaultCrewMember } from '../data/crewOptions'
import { createCrewMember } from '../services/crewService'

function CreateCrewmate() {
  const [values, setValues] = useState(defaultCrewMember)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    if (!values.name.trim()) return setError('Give your crewmate a name before saving.')

    try {
      setSubmitting(true)
      const member = await createCrewMember({ ...values, name: values.name.trim() })
      navigate(`/crew/${member.id}`)
    } catch {
      setError('The crewmate could not be created. Check the database setup and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="content-page">
      <Link className="back-link" to="/"><ArrowLeft size={17} /> Command deck</Link>
      <header className="page-header"><p className="eyebrow">New crew record</p><h1>Create a crewmate</h1><p>Configure every attribute before adding this recruit to the ship.</p></header>
      <CrewForm values={values} onChange={setValues} onSubmit={handleSubmit} submitting={submitting} submitLabel="Create crewmate" error={error} />
    </main>
  )
}

export default CreateCrewmate
