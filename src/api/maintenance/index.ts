import client from '../client';

export function checkConnection(): Promise<any> {
  return client.get('maintenance/check-connection').then((res) => {
    return res.data;
  });
}

export function getMissedMigrationsCount(): Promise<number> {
  return client.get('maintenance/migrations/missed').then((res) => {
    return res.data;
  });
}

export function applyMigrations(): Promise<number> {
  return client.post('maintenance/migrations/apply');
}
