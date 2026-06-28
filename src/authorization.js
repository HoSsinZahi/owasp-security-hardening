const { AuthorizationError } = require('./errors');

const ROLE_PERMISSIONS = {
  admin: ['manage_users', 'deploy', 'read_reports', 'view_content'],
  developer: ['deploy', 'read_reports', 'view_content'],
  viewer: ['view_content']
};

function hasPermission(role, action) {
  const permissions = ROLE_PERMISSIONS[role];
  if (!permissions) {
    return false;
  }
  return permissions.includes(action);
}

function authorize(user, action) {
  if (!user || !user.role) {
    throw new AuthorizationError('User role is required for authorization');
  }

  if (!ROLE_PERMISSIONS[user.role]) {
    throw new AuthorizationError(`Unknown role: ${user.role}`);
  }

  if (!hasPermission(user.role, action)) {
    throw new AuthorizationError(`Role "${user.role}" cannot perform "${action}"`);
  }

  return {
    allowed: true,
    role: user.role,
    action
  };
}

function getRolePermissions() {
  return {
    admin: [...ROLE_PERMISSIONS.admin],
    developer: [...ROLE_PERMISSIONS.developer],
    viewer: [...ROLE_PERMISSIONS.viewer]
  };
}

module.exports = {
  ROLE_PERMISSIONS,
  hasPermission,
  authorize,
  getRolePermissions
};
