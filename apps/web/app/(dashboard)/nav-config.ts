/**
 * WOW Web module list (MASTER_PROJECT_INSTRUCTIONS "WEB PORTAL"). `phase`
 * records which implementation phase unlocks the route so the sidebar can
 * honestly show what's live vs. not yet built, instead of linking to a
 * page that doesn't exist yet.
 */
export interface NavItem {
  label: string;
  href: string;
  phase: 0 | 1 | 2 | 3 | 4 | 5 | 6;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', href: '/', phase: 0 },
  { label: "Today's Operations", href: '/today', phase: 2 },
  { label: 'Calendar', href: '/calendar', phase: 3 },
  { label: 'Scheduling', href: '/scheduling', phase: 2 },
  { label: 'Routes', href: '/routes', phase: 2 },
  { label: 'Locations', href: '/locations', phase: 1 },
  { label: 'Communities', href: '/communities', phase: 1 },
  { label: 'Clients', href: '/clients', phase: 1 },
  { label: 'Contractors', href: '/contractors', phase: 1 },
  { label: 'Service Types', href: '/service-types', phase: 1 },
  { label: 'Tasks', href: '/tasks', phase: 1 },
  { label: 'Supplies', href: '/supplies', phase: 1 },
  { label: 'Service History', href: '/service-history', phase: 3 },
  { label: 'Clock Records', href: '/clock-records', phase: 2 },
  { label: 'Incidents', href: '/incidents', phase: 2 },
  { label: 'Photos', href: '/photos', phase: 2 },
  { label: 'Billing', href: '/billing', phase: 5 },
  { label: 'Compensation', href: '/compensation', phase: 5 },
  { label: 'Reports', href: '/reports', phase: 4 },
  { label: 'Imports / Exports', href: '/imports-exports', phase: 1 },
  { label: 'Users', href: '/users', phase: 1 },
  { label: 'Permissions', href: '/permissions', phase: 1 },
  { label: 'Audit Logs', href: '/audit-logs', phase: 0 },
  { label: 'Settings', href: '/settings', phase: 0 },
];
