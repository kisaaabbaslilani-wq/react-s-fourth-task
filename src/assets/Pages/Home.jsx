import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <h1>Welcome to User Management App</h1>
      <Link to="/users">View All Users</Link>
    </div>
  )
}
export default Home