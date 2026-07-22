import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

function NotFound() {
  return <main className="content-page"><div className="not-found"><span>404</span><h1>Lost in space</h1><p>This crew route does not exist.</p><Link className="primary-button" to="/"><ArrowLeft size={18} /> Return home</Link></div></main>
}

export default NotFound
