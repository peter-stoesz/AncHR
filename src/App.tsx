import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import Navigation from './components/Navigation'
import UserDirectory from './pages/UserDirectory'
import UserProfile from './pages/UserProfile'
import { mockUsers } from './data/mockData'
import { User } from './types'

function AppContent() {
  const navigate = useNavigate()
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  const handleUserSelect = (user: User) => {
    setSelectedUser(user)
    navigate(`/users/${user.id}`)
  }

  const handleUserSave = (updatedUser: User) => {
    setUsers(prevUsers => 
      prevUsers.map(user => user.id === updatedUser.id ? updatedUser : user)
    )
    setSelectedUser(updatedUser)
  }

  const handleUserDeactivate = (userId: string) => {
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId ? { ...user, status: 'inactive' as const } : user
      )
    )
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <Routes>
        <Route 
          path="/" 
          element={
            <UserDirectory 
              users={users} 
              onUserSelect={handleUserSelect}
              onAddUser={() => console.log('Add user clicked')}
            />
          } 
        />
        <Route 
          path="/users/:id" 
          element={
            selectedUser ? (
              <UserProfile 
                user={selectedUser}
                onSave={handleUserSave}
                onDeactivate={handleUserDeactivate}
              />
            ) : (
              <div className="flex items-center justify-center h-screen">
                <p className="text-gray-500">User not found</p>
              </div>
            )
          } 
        />
      </Routes>
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App