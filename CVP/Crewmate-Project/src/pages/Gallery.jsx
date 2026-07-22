import { Plus, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CrewCard from '../components/CrewCard'
import { listCrewMembers } from '../services/crewService'

function Gallery() {
  const [crew, setCrew] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    listCrewMembers()
      .then(setCrew)
      .catch(() => setError('The crew gallery could not be loaded.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <main className="content-page">
      <header className="page-header split-header">
        <div><p className="eyebrow">Ship roster</p><h1>Crewmate gallery</h1><p>Newest recruits appear first. Open any record for full mission details.</p></div>
        <Link className="primary-button" to="/create"><Plus size={18} /> Add crewmate</Link>
      </header>

      {loading && <div className="state-panel">Loading crew records...</div>}
      {error && <div className="state-panel error-state">{error}</div>}
      {!loading && !error && crew.length === 0 && (
        <div className="empty-gallery">
          <img src="/assets/crewmates.webp" alt="Colorful crewmates waiting for a team" />
          <Users size={30} />
          <h2>The ship is empty</h2>
          <p>Create your first crewmate to begin assembling the roster.</p>
          <Link className="primary-button" to="/create"><Plus size={18} /> Create first crewmate</Link>
        </div>
      )}
      {!loading && !error && crew.length > 0 && (
        <div className="crew-grid gallery-grid">
          {crew.map((member) => <CrewCard member={member} key={member.id} />)}
        </div>
      )}
    </main>
  )
}

export default Gallery
