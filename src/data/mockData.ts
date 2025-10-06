import { User, CorporateApp, PermissionProfile } from '../types'

export const permissionProfiles: PermissionProfile[] = [
  {
    id: 'standard',
    name: 'Standard User',
    description: 'Basic access to corporate applications',
    permissions: ['read', 'self-service']
  },
  {
    id: 'manager',
    name: 'Manager',
    description: 'Can manage team members and approve requests',
    permissions: ['read', 'write', 'approve', 'team-management']
  },
  {
    id: 'admin',
    name: 'Administrator',
    description: 'Full system access except critical configurations',
    permissions: ['read', 'write', 'delete', 'user-management', 'app-management']
  },
  {
    id: 'superadmin',
    name: 'Super Administrator',
    description: 'Complete system access including configurations',
    permissions: ['*']
  }
]

export const corporateApps: CorporateApp[] = [
  { id: 'salesforce', name: 'Salesforce', enabled: true, accessLevel: 'write', icon: '☁️', provisionedDate: '2024-01-15' },
  { id: 'office365', name: 'Office 365', enabled: true, accessLevel: 'write', icon: '📊', provisionedDate: '2024-01-01' },
  { id: 'slack', name: 'Slack', enabled: true, accessLevel: 'write', icon: '💬', provisionedDate: '2024-01-01' },
  { id: 'jira', name: 'Jira', enabled: false, accessLevel: 'read', icon: '🎯' },
  { id: 'github', name: 'GitHub', enabled: false, accessLevel: 'admin', icon: '💻' },
  { id: 'zendesk', name: 'Zendesk', enabled: true, accessLevel: 'write', icon: '🎧', provisionedDate: '2024-02-01' },
  { id: 'aws', name: 'AWS Console', enabled: false, accessLevel: 'read', icon: '☁️' },
  { id: 'datadog', name: 'Datadog', enabled: false, accessLevel: 'read', icon: '📈' },
]

export const mockUsers: User[] = [
  {
    id: '1',
    employeeId: 'EMP001',
    username: 'john.smith',
    firstName: 'John',
    lastName: 'Smith',
    email: 'john.smith@company.com',
    division: 'Engineering',
    team: 'Platform',
    role: 'Senior Engineer',
    status: 'active',
    permissions: permissionProfiles[1],
    corporateAccess: corporateApps.filter(app => ['salesforce', 'office365', 'slack', 'github'].includes(app.id)),
    contactCenterAccess: {
      platform: 'NICE CXone',
      role: 'Supervisor',
      skills: ['Technical Support', 'Escalations', 'Training'],
      queues: ['Tech Support L2', 'Escalations'],
      supervisor: true
    },
    lastModified: '2024-10-01T10:30:00Z',
    createdDate: '2023-01-15T08:00:00Z'
  },
  {
    id: '2',
    employeeId: 'EMP002',
    username: 'jane.doe',
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane.doe@company.com',
    division: 'Sales',
    team: 'Enterprise',
    role: 'Account Executive',
    status: 'active',
    permissions: permissionProfiles[0],
    corporateAccess: corporateApps.filter(app => ['salesforce', 'office365', 'slack'].includes(app.id)),
    lastModified: '2024-09-28T14:20:00Z',
    createdDate: '2023-03-10T09:00:00Z'
  },
  {
    id: '3',
    employeeId: 'EMP003',
    username: 'michael.johnson',
    firstName: 'Michael',
    lastName: 'Johnson',
    email: 'michael.johnson@company.com',
    division: 'Customer Success',
    team: 'Support',
    role: 'Support Agent',
    status: 'active',
    permissions: permissionProfiles[0],
    corporateAccess: corporateApps.filter(app => ['office365', 'slack', 'zendesk'].includes(app.id)),
    contactCenterAccess: {
      platform: 'NICE CXone',
      role: 'Agent',
      skills: ['Customer Service', 'Billing', 'Technical Support'],
      queues: ['General Support', 'Billing'],
      supervisor: false
    },
    lastModified: '2024-10-05T09:15:00Z',
    createdDate: '2023-06-20T10:00:00Z'
  },
  {
    id: '4',
    employeeId: 'EMP004',
    username: 'sarah.williams',
    firstName: 'Sarah',
    lastName: 'Williams',
    email: 'sarah.williams@company.com',
    division: 'Marketing',
    team: 'Digital',
    role: 'Marketing Manager',
    status: 'active',
    permissions: permissionProfiles[1],
    corporateAccess: corporateApps.filter(app => ['office365', 'slack'].includes(app.id)),
    lastModified: '2024-10-03T11:45:00Z',
    createdDate: '2022-11-01T08:30:00Z'
  },
  {
    id: '5',
    employeeId: 'EMP005',
    username: 'robert.brown',
    firstName: 'Robert',
    lastName: 'Brown',
    email: 'robert.brown@company.com',
    division: 'Engineering',
    team: 'DevOps',
    role: 'DevOps Engineer',
    status: 'suspended',
    permissions: permissionProfiles[2],
    corporateAccess: corporateApps.filter(app => ['office365', 'slack', 'github', 'aws', 'datadog'].includes(app.id)),
    lastModified: '2024-10-04T16:00:00Z',
    createdDate: '2023-02-15T09:00:00Z'
  },
  {
    id: '6',
    employeeId: 'EMP006',
    username: 'emily.davis',
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily.davis@company.com',
    division: 'Operations',
    team: 'HR',
    role: 'HR Manager',
    status: 'active',
    permissions: permissionProfiles[2],
    corporateAccess: corporateApps.filter(app => ['office365', 'slack'].includes(app.id)),
    lastModified: '2024-10-02T13:30:00Z',
    createdDate: '2022-08-10T10:00:00Z'
  },
  {
    id: '7',
    employeeId: 'EMP007',
    username: 'david.wilson',
    firstName: 'David',
    lastName: 'Wilson',
    email: 'david.wilson@company.com',
    division: 'Sales',
    team: 'SMB',
    role: 'Sales Representative',
    status: 'inactive',
    permissions: permissionProfiles[0],
    corporateAccess: corporateApps.filter(app => ['salesforce', 'office365'].includes(app.id)),
    lastModified: '2024-08-30T17:00:00Z',
    createdDate: '2023-05-01T09:00:00Z'
  },
  {
    id: '8',
    employeeId: 'EMP008',
    username: 'lisa.martinez',
    firstName: 'Lisa',
    lastName: 'Martinez',
    email: 'lisa.martinez@company.com',
    division: 'Customer Success',
    team: 'Account Management',
    role: 'Customer Success Manager',
    status: 'active',
    permissions: permissionProfiles[1],
    corporateAccess: corporateApps.filter(app => ['salesforce', 'office365', 'slack', 'zendesk'].includes(app.id)),
    contactCenterAccess: {
      platform: 'Genesys Cloud',
      role: 'Supervisor',
      skills: ['Account Management', 'Upselling', 'Retention'],
      queues: ['VIP Support', 'Account Management'],
      supervisor: true
    },
    lastModified: '2024-10-05T14:45:00Z',
    createdDate: '2023-07-15T10:00:00Z'
  },
  {
    id: '9',
    employeeId: 'EMP009',
    username: 'james.taylor',
    firstName: 'James',
    lastName: 'Taylor',
    email: 'james.taylor@company.com',
    division: 'Engineering',
    team: 'Frontend',
    role: 'Frontend Developer',
    status: 'active',
    permissions: permissionProfiles[0],
    corporateAccess: corporateApps.filter(app => ['office365', 'slack', 'github', 'jira'].includes(app.id)),
    lastModified: '2024-10-01T09:00:00Z',
    createdDate: '2024-01-10T08:00:00Z'
  },
  {
    id: '10',
    employeeId: 'EMP010',
    username: 'maria.garcia',
    firstName: 'Maria',
    lastName: 'Garcia',
    email: 'maria.garcia@company.com',
    division: 'Operations',
    team: 'Finance',
    role: 'Financial Analyst',
    status: 'active',
    permissions: permissionProfiles[1],
    corporateAccess: corporateApps.filter(app => ['office365', 'slack'].includes(app.id)),
    lastModified: '2024-09-25T15:30:00Z',
    createdDate: '2023-09-01T09:00:00Z'
  }
]