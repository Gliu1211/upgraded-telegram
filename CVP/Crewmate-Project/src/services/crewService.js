import { isSupabaseConfigured, supabase } from '../lib/supabase'

const TABLE_NAME = 'crew_members'
const LOCAL_STORAGE_KEY = 'slipstream-crew-members'

function readLocalCrew() {
  const storedCrew = localStorage.getItem(LOCAL_STORAGE_KEY)
  return storedCrew ? JSON.parse(storedCrew) : []
}

function writeLocalCrew(crew) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(crew))
}

function sortNewestFirst(crew) {
  return [...crew].sort(
    (first, second) => new Date(second.created_at) - new Date(first.created_at),
  )
}

function editableFields(values) {
  return {
    name: values.name,
    role: values.role,
    specialty: values.specialty,
    temperament: values.temperament,
    suit_color: values.suit_color,
    speed: values.speed,
  }
}

export async function listCrewMembers() {
  if (!isSupabaseConfigured) return sortNewestFirst(readLocalCrew())

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getCrewMember(id) {
  if (!isSupabaseConfigured) {
    return readLocalCrew().find((member) => member.id === id) ?? null
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error) throw error
  return data
}

export async function createCrewMember(values) {
  const fields = editableFields(values)

  if (!isSupabaseConfigured) {
    const now = new Date().toISOString()
    const member = {
      ...fields,
      id: crypto.randomUUID(),
      created_at: now,
      updated_at: now,
    }
    writeLocalCrew([member, ...readLocalCrew()])
    return member
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .insert(fields)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateCrewMember(id, values) {
  const fields = editableFields(values)

  if (!isSupabaseConfigured) {
    let updatedMember = null
    const crew = readLocalCrew().map((member) => {
      if (member.id !== id) return member
      updatedMember = {
        ...member,
        ...fields,
        updated_at: new Date().toISOString(),
      }
      return updatedMember
    })
    writeLocalCrew(crew)
    return updatedMember
  }

  const { data, error } = await supabase
    .from(TABLE_NAME)
    .update({ ...fields, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteCrewMember(id) {
  if (!isSupabaseConfigured) {
    writeLocalCrew(readLocalCrew().filter((member) => member.id !== id))
    return
  }

  const { error } = await supabase.from(TABLE_NAME).delete().eq('id', id)
  if (error) throw error
}

export { isSupabaseConfigured }
