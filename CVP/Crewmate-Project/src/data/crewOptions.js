import { Cross, Radio, ScanSearch, Shield, Telescope, Wrench } from 'lucide-react'

export const roles = [
  { value: 'Captain', icon: Radio, description: 'Leads the mission' },
  { value: 'Engineer', icon: Wrench, description: 'Keeps systems online' },
  { value: 'Medic', icon: Cross, description: 'Protects crew health' },
  { value: 'Security', icon: Shield, description: 'Watches for impostors' },
]

export const specialties = [
  { value: 'Engines', icon: Wrench },
  { value: 'Navigation', icon: Telescope },
  { value: 'Communications', icon: Radio },
  { value: 'Investigation', icon: ScanSearch },
]

export const temperaments = ['Bold', 'Calm', 'Calculated', 'Unpredictable']

export const suitColors = [
  { value: 'Red', hex: '#d91d24' },
  { value: 'Blue', hex: '#2448d8' },
  { value: 'Green', hex: '#168b3b' },
  { value: 'Lime', hex: '#43df27' },
  { value: 'Cyan', hex: '#35e2d1' },
  { value: 'Purple', hex: '#7437b9' },
  { value: 'Yellow', hex: '#f5ed3b' },
  { value: 'Orange', hex: '#f17b10' },
  { value: 'Pink', hex: '#e63fab' },
  { value: 'White', hex: '#d9e1ec' },
  { value: 'Black', hex: '#30363d' },
  { value: 'Brown', hex: '#7a4a23' },
]

export const defaultCrewMember = {
  name: '',
  role: 'Captain',
  specialty: 'Engines',
  temperament: 'Bold',
  suit_color: 'Red',
  speed: 5,
}

export function getColorHex(colorName) {
  return suitColors.find((color) => color.value === colorName)?.hex ?? '#32d6ca'
}
