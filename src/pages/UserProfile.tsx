import React, { useState } from 'react'
import { 
  Camera, 
  Edit2, 
  Save, 
  X, 
  Shield, 
  Building, 
  Users, 
  Mail,
  Phone,
  Calendar,
  AlertCircle,
  Check
} from 'lucide-react'
import { User, CorporateApp } from '../types'

interface UserProfileProps {
  user: User
  onSave?: (user: User) => void
  onDeactivate?: (userId: string) => void
}

const UserProfile: React.FC<UserProfileProps> = ({ user: initialUser, onSave, onDeactivate }) => {
  const [user, setUser] = useState(initialUser)
  const [isEditing, setIsEditing] = useState(false)
  const [activeTab, setActiveTab] = useState<'corporate' | 'contact-center' | 'audit'>('corporate')
  const [showDeactivateConfirm, setShowDeactivateConfirm] = useState(false)

  const handleFieldChange = (field: keyof User, value: any) => {
    setUser(prev => ({ ...prev, [field]: value }))
  }

  const handleAppToggle = (appId: string) => {
    setUser(prev => ({
      ...prev,
      corporateAccess: prev.corporateAccess.map(app =>
        app.id === appId ? { ...app, enabled: !app.enabled } : app
      )
    }))
  }

  const handleSave = () => {
    onSave?.(user)
    setIsEditing(false)
  }

  const handleDeactivate = () => {
    onDeactivate?.(user.id)
    setShowDeactivateConfirm(false)
  }

  const availableApps: CorporateApp[] = [
    { id: 'salesforce', name: 'Salesforce', enabled: true, accessLevel: 'write', icon: '☁️' },
    { id: 'office365', name: 'Office 365', enabled: true, accessLevel: 'write', icon: '📊' },
    { id: 'slack', name: 'Slack', enabled: true, accessLevel: 'write', icon: '💬' },
    { id: 'jira', name: 'Jira', enabled: false, accessLevel: 'read', icon: '🎯' },
    { id: 'github', name: 'GitHub', enabled: false, accessLevel: 'admin', icon: '💻' },
    { id: 'zendesk', name: 'Zendesk', enabled: true, accessLevel: 'write', icon: '🎧' },
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-16">
      <div className="bg-white rounded-lg shadow-soft overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-1/4 p-6 bg-gray-50 border-r border-gray-200">
            <div className="text-center">
              <div className="relative inline-block">
                <div className="w-32 h-32 rounded-full bg-primary-600 flex items-center justify-center text-white text-4xl font-semibold">
                  {user.firstName[0]}{user.lastName[0]}
                </div>
                <button className="absolute bottom-0 right-0 p-2 bg-white rounded-full shadow-medium hover:shadow-large transition-shadow">
                  <Camera className="h-4 w-4 text-gray-600" />
                </button>
              </div>
              
              <div className="mt-6">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  user.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : user.status === 'suspended'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                </span>
              </div>

              <div className="mt-4 text-sm text-gray-500">
                <p className="flex items-center justify-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  Joined {new Date(user.createdDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {user.firstName} {user.lastName}
              </h2>
              <button
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className={isEditing ? 'btn-primary' : 'btn-secondary'}
              >
                {isEditing ? (
                  <>
                    <Save className="h-4 w-4 inline mr-2" />
                    Save Changes
                  </>
                ) : (
                  <>
                    <Edit2 className="h-4 w-4 inline mr-2" />
                    Edit
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Employee ID
                </label>
                <input
                  type="text"
                  value={user.employeeId}
                  disabled
                  className="input-field w-full bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  type="text"
                  value={user.username}
                  onChange={(e) => handleFieldChange('username', e.target.value)}
                  disabled={!isEditing}
                  className="input-field w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Mail className="h-4 w-4 inline mr-1" />
                  Email
                </label>
                <input
                  type="email"
                  value={user.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  disabled={!isEditing}
                  className="input-field w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Building className="h-4 w-4 inline mr-1" />
                  Division
                </label>
                <select
                  value={user.division}
                  onChange={(e) => handleFieldChange('division', e.target.value)}
                  disabled={!isEditing}
                  className="input-field w-full"
                >
                  <option>Sales</option>
                  <option>Marketing</option>
                  <option>Engineering</option>
                  <option>Customer Success</option>
                  <option>Operations</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Users className="h-4 w-4 inline mr-1" />
                  Team
                </label>
                <input
                  type="text"
                  value={user.team}
                  onChange={(e) => handleFieldChange('team', e.target.value)}
                  disabled={!isEditing}
                  className="input-field w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Shield className="h-4 w-4 inline mr-1" />
                  Permission Profile
                </label>
                <select
                  value={user.permissions.id}
                  disabled={!isEditing}
                  className="input-field w-full"
                >
                  <option value="standard">Standard User</option>
                  <option value="manager">Manager</option>
                  <option value="admin">Administrator</option>
                  <option value="superadmin">Super Administrator</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('corporate')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'corporate'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Corporate Applications
            </button>
            <button
              onClick={() => setActiveTab('contact-center')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'contact-center'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Contact Center Access
            </button>
            <button
              onClick={() => setActiveTab('audit')}
              className={`px-6 py-3 text-sm font-medium transition-colors ${
                activeTab === 'audit'
                  ? 'text-primary-600 border-b-2 border-primary-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Activity Log
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'corporate' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {availableApps.map(app => {
                  const userApp = user.corporateAccess.find(ua => ua.id === app.id)
                  const isEnabled = userApp?.enabled || false
                  
                  return (
                    <div
                      key={app.id}
                      className={`p-4 rounded-lg border ${
                        isEnabled ? 'border-primary-200 bg-primary-50' : 'border-gray-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{app.icon}</span>
                          <div>
                            <h4 className="font-medium text-gray-900">{app.name}</h4>
                            <p className="text-sm text-gray-500">{app.accessLevel}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => handleAppToggle(app.id)}
                          disabled={!isEditing}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            isEnabled ? 'bg-primary-600' : 'bg-gray-200'
                          } ${!isEditing ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              isEnabled ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            {activeTab === 'contact-center' && (
              <div className="space-y-4">
                {user.contactCenterAccess ? (
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Platform
                        </label>
                        <select 
                          value={user.contactCenterAccess.platform}
                          disabled={!isEditing}
                          className="input-field w-full"
                        >
                          <option>NICE CXone</option>
                          <option>Genesys Cloud</option>
                          <option>Five9</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Role
                        </label>
                        <select 
                          value={user.contactCenterAccess.role}
                          disabled={!isEditing}
                          className="input-field w-full"
                        >
                          <option>Agent</option>
                          <option>Supervisor</option>
                          <option>Administrator</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="mt-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Skills
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {user.contactCenterAccess.skills.map(skill => (
                          <span
                            key={skill}
                            className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Phone className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                    <p>No contact center access configured</p>
                    {isEditing && (
                      <button className="mt-4 btn-primary">
                        Add Contact Center Access
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'audit' && (
              <div className="space-y-3">
                {[
                  { action: 'Password Reset', by: 'System', time: '2 hours ago' },
                  { action: 'Added Salesforce Access', by: 'John Admin', time: '1 day ago' },
                  { action: 'Profile Updated', by: 'Jane Manager', time: '3 days ago' },
                  { action: 'Created User', by: 'System', time: '30 days ago' },
                ].map((log, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{log.action}</p>
                      <p className="text-sm text-gray-500">by {log.by}</p>
                    </div>
                    <span className="text-sm text-gray-500">{log.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
          <div className="flex justify-between">
            <button
              onClick={() => setShowDeactivateConfirm(true)}
              className="btn-danger"
            >
              <AlertCircle className="h-4 w-4 inline mr-2" />
              Deactivate User
            </button>
          </div>
        </div>
      </div>

      {showDeactivateConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-large">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Confirm Deactivation</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to deactivate {user.firstName} {user.lastName}? 
              This will revoke all access and the user will not be able to log in.
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeactivateConfirm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleDeactivate}
                className="btn-danger"
              >
                Deactivate
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserProfile