import { Minus, Plus, Save } from 'lucide-react'
import { roles, specialties, suitColors, temperaments } from '../data/crewOptions'
import CrewAvatar from './CrewAvatar'

function CrewForm({ values, onChange, onSubmit, submitting, submitLabel, error }) {
  const setValue = (field, value) => onChange({ ...values, [field]: value })

  return (
    <form className="crew-form" onSubmit={onSubmit}>
      <section className="form-preview" aria-label="Crewmate preview">
        <CrewAvatar member={values} size="large" />
        <div>
          <span>Live preview</span>
          <strong>{values.name.trim() || 'Unnamed crewmate'}</strong>
          <small>{values.role} · {values.specialty}</small>
        </div>
      </section>

      <div className="form-section">
        <div className="form-heading"><span>01</span><div><h2>Identity</h2><p>Set the crew record and movement speed.</p></div></div>
        <div className="field-grid">
          <label className="text-field">
            <span>Name</span>
            <input
              type="text"
              value={values.name}
              onChange={(event) => setValue('name', event.target.value)}
              placeholder="Enter crewmate name"
              maxLength={36}
              required
            />
          </label>
          <div className="text-field">
            <span>Speed rating</span>
            <div className="speed-stepper">
              <button type="button" onClick={() => setValue('speed', Math.max(1, values.speed - 1))} disabled={values.speed === 1} aria-label="Decrease speed"><Minus size={17} /></button>
              <output aria-live="polite"><strong>{values.speed}</strong><small>of 10</small></output>
              <button type="button" onClick={() => setValue('speed', Math.min(10, values.speed + 1))} disabled={values.speed === 10} aria-label="Increase speed"><Plus size={17} /></button>
            </div>
          </div>
        </div>
      </div>

      <div className="form-section">
        <div className="form-heading"><span>02</span><div><h2>Ship role</h2><p>Choose one responsibility for this mission.</p></div></div>
        <div className="choice-grid roles-grid">
          {roles.map(({ value, icon: Icon, description }) => (
            <button
              className={values.role === value ? 'choice active' : 'choice'}
              type="button"
              onClick={() => setValue('role', value)}
              key={value}
            >
              <Icon size={20} />
              <span><strong>{value}</strong><small>{description}</small></span>
            </button>
          ))}
        </div>
      </div>

      <div className="form-section">
        <div className="form-heading"><span>03</span><div><h2>Task specialty</h2><p>Pick the station where they perform best.</p></div></div>
        <div className="choice-grid specialty-grid">
          {specialties.map(({ value, icon: Icon }) => (
            <button
              className={values.specialty === value ? 'choice compact active' : 'choice compact'}
              type="button"
              onClick={() => setValue('specialty', value)}
              key={value}
            >
              <Icon size={18} />
              <strong>{value}</strong>
            </button>
          ))}
        </div>
      </div>

      <div className="form-section">
        <div className="form-heading"><span>04</span><div><h2>Suit and temperament</h2><p>Finish the visual and personality profile.</p></div></div>
        <div className="color-grid" aria-label="Suit color">
          {suitColors.map((color) => (
            <button
              type="button"
              className={values.suit_color === color.value ? 'color-choice active' : 'color-choice'}
              onClick={() => setValue('suit_color', color.value)}
              key={color.value}
              aria-label={color.value}
              title={color.value}
            >
              <span style={{ background: color.hex }} />
            </button>
          ))}
        </div>
        <div className="temperament-control" aria-label="Temperament">
          {temperaments.map((temperament) => (
            <button
              type="button"
              className={values.temperament === temperament ? 'active' : ''}
              onClick={() => setValue('temperament', temperament)}
              key={temperament}
            >
              {temperament}
            </button>
          ))}
        </div>
      </div>

      {error && <p className="form-error" role="alert">{error}</p>}

      <button className="primary-button form-submit" type="submit" disabled={submitting}>
        <Save size={18} />
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}

export default CrewForm
