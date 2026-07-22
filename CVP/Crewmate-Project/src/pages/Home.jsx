import { ArrowRight, Plus, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CrewCard from '../components/CrewCard'
import { listCrewMembers } from '../services/crewService'

function Home() {
  const [crew, setCrew] = useState([])

  useEffect(() => {
    listCrewMembers().then(setCrew).catch(() => setCrew([]))
  }, [])

  return (
    <main>
      <section className="home-hero">
        <img src="/assets/crewmates.webp" alt="A lineup of colorful crewmates" />
        <div className="home-hero-overlay" />
        <div className="home-hero-copy">
          <p className="eyebrow">Crew assembly terminal</p>
          <h1>Build a crew worth trusting.</h1>
          <p>Name your crewmates, assign ship roles, and prepare the roster before launch.</p>
          <div className="hero-actions">
            <Link className="primary-button" to="/create"><Plus size={18} /> Create crewmate</Link>
            <Link className="secondary-button" to="/gallery">Open gallery <ArrowRight size={18} /></Link>
          </div>
        </div>
        <div className="hero-roster-count"><Users size={18} /><span><strong>{crew.length}</strong> crew ready</span></div>
      </section>

      <section className="home-roster page-section">
        <div className="section-heading">
          <div><p className="eyebrow">Recent recruits</p><h2>Latest crew records</h2></div>
          <Link to="/gallery">View full gallery <ArrowRight size={17} /></Link>
        </div>
        {crew.length ? (
          <div className="crew-grid compact-grid">
            {crew.slice(0, 3).map((member) => <CrewCard member={member} key={member.id} />)}
          </div>
        ) : (
          <div className="empty-state compact-empty">
            <Users size={26} />
            <div><strong>No crew records yet</strong><span>Your first recruit will appear here.</span></div>
            <Link className="text-link" to="/create">Create one <ArrowRight size={16} /></Link>
          </div>
        )}
      </section>
    </main>
  )
}

export default Home
