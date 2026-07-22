import { ArrowUpRight, Pencil } from 'lucide-react'
import { Link } from 'react-router-dom'
import CrewAvatar from './CrewAvatar'

function CrewCard({ member }) {
  return (
    <article className="crew-card">
      <Link className="crew-card-main" to={`/crew/${member.id}`}>
        <CrewAvatar member={member} />
        <div className="crew-card-copy">
          <div className="crew-card-title">
            <span>{member.role}</span>
            <ArrowUpRight size={17} />
          </div>
          <h2>{member.name}</h2>
          <p>{member.specialty} specialist · Speed {member.speed}</p>
        </div>
      </Link>
      <div className="crew-card-footer">
        <span>{member.temperament}</span>
        <Link className="icon-button" to={`/crew/${member.id}/edit`} aria-label={`Edit ${member.name}`} title="Edit crewmate">
          <Pencil size={17} />
        </Link>
      </div>
    </article>
  )
}

export default CrewCard
