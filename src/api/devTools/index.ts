import instance from 'src/api/client';

export function getPendingMigrations(): Promise<number> {
  return instance.get(`dev-tools/migrations`).then((res) => res.data.pendingMigrations);
}

export function applyPendingMigrations(): Promise<void> {
  return instance.post(`dev-tools/align-db`);
}
