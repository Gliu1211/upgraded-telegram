import { UserRound } from 'lucide-react'
import { getColorHex } from '../data/crewOptions'

function CrewAvatar({ member, size = 'medium' }) {
  const color = getColorHex(member.suit_color)

  return (
    <div
      className={`crew-avatar ${size}`}
      style={{ '--suit-color': color }}
      aria-label={`${member.suit_color} suit`}
    >
      <UserRound aria-hidden="true" />
      <span className="visor" />
    </div>
  )
}

export default CrewAvatar
