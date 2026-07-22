import { ArrowLeft, Gauge, Pencil, Radio, ShieldCheck, Wrench } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import CrewAvatar from '../components/CrewAvatar'
import { useCrewMember } from '../hooks/useCrewMember'

function getCrewInsight(member) {
  if (member.speed >= 8) return `${member.name} is built for emergency sprints and fast task clears.`
  if (member.speed <= 3) return `${member.name} moves carefully. Pair them with a faster crewmate for timed tasks.`
  if (member.temperament === 'Unpredictable') return `${member.name} keeps everyone guessing. Watch their route closely.`
  return `${member.name} brings a balanced profile to the ship roster.`
}

function CrewmateDetail() {
  const { id } = useParams()
  const { member, loading, error } = useCrewMember(id)

  if (loading) return <main className="content-page"><div className="state-panel">Loading crew record...</div></main>
  if (error) return <main className="content-page"><div className="state-panel error-state">{error}</div></main>
  if (!member) return <main className="content-page"><div className="state-panel">Crewmate not found.</div></main>

  const stats = [
    { label: 'Ship role', value: member.role, icon: ShieldCheck },
    { label: 'Task specialty', value: member.specialty, icon: Wrench },
    { label: 'Speed rating', value: `${member.speed} / 10`, icon: Gauge },
    { label: 'Temperament', value: member.temperament, icon: Radio },
  ]

  return (
    <main className="content-page detail-page">
      <Link className="back-link" to="/gallery"><ArrowLeft size={17} /> Crewmate gallery</Link>
      <section className="detail-hero">
        <CrewAvatar member={member} size="hero" />
        <div><p className="eyebrow">Crew record · {member.suit_color} suit</p><h1>{member.name}</h1><p>{getCrewInsight(member)}</p><Link className="primary-button" to={`/crew/${member.id}/edit`}><Pencil size={18} /> Edit crewmate</Link></div>
      </section>
      <section className="detail-stats" aria-label="Crewmate statistics">
        {stats.map(({ label, value, icon: Icon }) => (
          <article key={label}><Icon size={20} /><span>{label}</span><strong>{value}</strong></article>
        ))}
      </section>
      <section className="record-meta">
        <div><span>Created</span><strong>{new Date(member.created_at).toLocaleString()}</strong></div>
        <div><span>Last updated</span><strong>{new Date(member.updated_at).toLocaleString()}</strong></div>
        <div><span>Record ID</span><strong>{member.id}</strong></div>
      </section>
    </main>
  )
}

export default CrewmateDetail
