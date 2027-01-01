import { Role } from '../types';

export type AdminAction =
  | 'dashboard:view'
  | 'dashboard:full'
  | 'applications:view'
  | 'applications:review'
  | 'applications:add'
  | 'applications:decide'
  | 'applications:assign'
  | 'applications:archive'
  | 'applications:export'
  | 'opportunities:view'
  | 'opportunities:edit'
  | 'opportunities:publish'
  | 'opportunities:archive'
  | 'courses:view'
  | 'courses:edit'
  | 'courses:publish'
  | 'courses:archive'
  | 'courses:export'
  | 'content:manage'
  | 'about:manage'
  | 'legal:view'
  | 'legal:draft'
  | 'legal:publish'
  | 'site:home'
  | 'messages:manage'
  | 'subscribers:manage'
  | 'notifications:send'
  | 'users:manage'
  | 'staff:manage'
  | 'activity:view'
  | 'settings:view'
  | 'settings:org';

const ROLE_PERMISSIONS: Record<Role, Set<AdminAction>> = {
  super_admin: new Set<AdminAction>([
    'dashboard:view',
    'dashboard:full',
    'applications:view',
    'applications:review',
    'applications:add',
    'applications:decide',
    'applications:assign',
    'applications:archive',
    'applications:export',
    'opportunities:view',
    'opportunities:edit',
    'opportunities:publish',
    'opportunities:archive',
    'courses:view',
    'courses:edit',
    'courses:publish',
    'courses:archive',
    'courses:export',
    'content:manage',
    'about:manage',
    'legal:view',
    'legal:draft',
    'legal:publish',
    'site:home',
    'messages:manage',
    'subscribers:manage',
    'notifications:send',
    'users:manage',
    'staff:manage',
    'activity:view',
    'settings:view',
    'settings:org',
  ]),
  editor: new Set<AdminAction>([
    'dashboard:view',
    'opportunities:view',
    'opportunities:edit',
    'courses:view',
    'courses:edit',
    'content:manage',
    'about:manage',
    'legal:view',
    'legal:draft',
    'site:home',
    'messages:manage',
    'subscribers:manage',
    'notifications:send',
    'settings:view',
  ]),
  reviewer: new Set<AdminAction>([
    'dashboard:view',
    'applications:view',
    'applications:review',
    'applications:add',
    'opportunities:view',
    'courses:view',
    'settings:view',
  ]),
};

export function can(role: Role | null | undefined, action: AdminAction): boolean {
  if (!role) return false;
  return ROLE_PERMISSIONS[role]?.has(action) ?? false;
}

export const ROLE_LABELS: Record<Role, string> = {
  super_admin: 'Super Admin',
  editor: 'Content Editor',
  reviewer: 'Reviewer',
};
