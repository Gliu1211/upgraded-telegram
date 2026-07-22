import { useEffect, useState } from 'react'
import { getCrewMember } from '../services/crewService'

export function useCrewMember(id) {
  const [member, setMember] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadMember() {
      try {
        setLoading(true)
        const data = await getCrewMember(id)
        if (active) setMember(data)
      } catch {
        if (active) setError('This crew record could not be loaded.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadMember()
    return () => { active = false }
  }, [id])

  return { member, setMember, loading, error }
}
