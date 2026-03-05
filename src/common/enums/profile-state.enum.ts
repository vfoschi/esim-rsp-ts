export enum ProfileState {
  AVAILABLE = 'AVAILABLE',
  DOWNLOADED = 'DOWNLOADED',
  INSTALLED = 'INSTALLED',
  ENABLED = 'ENABLED',
  DISABLED = 'DISABLED',
  DELETED = 'DELETED',
}

export enum ProfileClass {
  TEST = 'test',
  PROVISIONING = 'provisioning',
  OPERATIONAL = 'operational',
}

export enum NotificationEvent {
  INSTALL = 'install',
  ENABLE = 'enable',
  DISABLE = 'disable',
  DELETE = 'delete',
}

export enum OrderStatus {
  RELEASED = 'RELEASED',
  DOWNLOADED = 'DOWNLOADED',
  INSTALLED = 'INSTALLED',
  ERROR = 'ERROR',
  REVOKED = 'REVOKED',
}
