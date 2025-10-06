export interface User {
  id: string
  employeeId: string
  username: string
  firstName: string
  lastName: string
  email: string
  division: string
  team: string
  role: string
  status: 'active' | 'inactive' | 'suspended'
  avatar?: string
  permissions: PermissionProfile
  corporateAccess: CorporateApp[]
  contactCenterAccess?: ContactCenterRole
  lastModified: string
  createdDate: string
}

export interface PermissionProfile {
  id: string
  name: string
  description: string
  permissions: string[]
}

export interface CorporateApp {
  id: string
  name: string
  icon?: string
  enabled: boolean
  accessLevel?: 'read' | 'write' | 'admin'
  provisionedDate?: string
}

export interface ContactCenterRole {
  platform: string
  role: string
  skills: string[]
  queues: string[]
  supervisor?: boolean
}

export interface AuditLog {
  id: string
  userId: string
  action: string
  performedBy: string
  timestamp: string
  details: Record<string, any>
}