/**
 * Fresh Demo Master Data, Empty Initial Entries & Default Demo Users
 * Local-only demo mode: no external data is fetched.
 */

export const INITIAL_MASTER_DATA = {
  incharges: [
    'Supervisor 1',
    'Supervisor 2',
    'Supervisor 3',
    'Supervisor 4'
  ],
  labourers: [
    'Worker 1',
    'Worker 2',
    'Worker 3',
    'Worker 4',
    'Worker 5',
    'Worker 6',
    'Worker 7',
    'Worker 8'
  ],
  shifts: ['Shift 1', 'Shift 2', 'Shift 3', 'Shift 4'],
  workTypes: [
    { name: 'Production', defaultRate: 450, unit: 'Tons' },
    { name: 'Loading', defaultRate: 480, unit: 'Tons' },
    { name: 'Loading Jumbo', defaultRate: 480, unit: 'Tons' },
    { name: 'Unloading', defaultRate: 450, unit: 'Tons' },
    { name: 'Unloading Jumbo', defaultRate: 450, unit: 'Tons' },
    { name: 'Daily Wags', defaultRate: 400, unit: 'Day' },
    { name: 'Grinding', defaultRate: 500, unit: 'Units' },
    { name: 'Housekeeping', defaultRate: 380, unit: 'Area' },
    { name: 'Mechanical', defaultRate: 550, unit: 'Jobs' },
    { name: 'Crusing', defaultRate: 460, unit: 'Tons' }
  ],
  firmNames: ['Demo Firm A', 'Demo Firm B', 'Demo Firm C']
};

// Fresh demo starts with zero pre-loaded entries
export const INITIAL_ENTRIES = [];

export const DEFAULT_LOGIN_USERS = [
  {
    id: 'usr_admin',
    username: 'admin',
    password: 'admin123',
    name: 'Admin',
    role: 'admin',
    status: 'active',
    assignedFirms: ['*'],
    permissions: ['dashboard', 'new_entry', 'tracker', 'verification', 'payment_report', 'reports', 'admin']
  },
  {
    id: 'usr_demo',
    username: 'demo',
    password: 'user123',
    name: 'Demo User',
    role: 'user',
    status: 'active',
    assignedFirms: ['*'],
    permissions: ['dashboard', 'new_entry', 'tracker', 'verification', 'payment_report']
  }
];
