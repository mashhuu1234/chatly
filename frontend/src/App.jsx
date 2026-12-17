import { useState } from 'react'
import AuthPage from './components/AuthPage'
import ChatDashboard from './components/ChatDashboard'
import './App.css'

const SESSION_STORAGE_KEY = 'chatly-session'

function getSavedUser() {
  const savedSession = window.localStorage.getItem(SESSION_STORAGE_KEY)
  if (!savedSession) return null

  try {
    const user = JSON.parse(savedSession)
    if (
      typeof user.name === 'string' &&
      user.name.trim() &&
      typeof user.email === 'string' &&
      user.email.trim()
    ) {
      return user
    }
  } catch (error) {
    console.error('Unable to read the saved Chatly session.', error)
  }

  console.warn('The saved Chatly session is invalid and has been cleared.')
  window.localStorage.removeItem(SESSION_STORAGE_KEY)
  return null
}

function App() {
  const [user, setUser] = useState(getSavedUser)
  const [authMode, setAuthMode] = useState('login')

  function authenticate(userDetails) {
    const session = {
      name: userDetails.name,
      email: userDetails.email,
    }
    window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
    setUser(session)
  }

  function logout() {
    window.localStorage.removeItem(SESSION_STORAGE_KEY)
    setUser(null)
    setAuthMode('login')
  }

  if (!user) {
    return (
      <AuthPage
        mode={authMode}
        onModeChange={setAuthMode}
        onAuthenticate={authenticate}
      />
    )
  }

  return <ChatDashboard user={user} onLogout={logout} />
}

export default App
