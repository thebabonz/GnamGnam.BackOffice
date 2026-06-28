import client from '../client';

export function checkConnection(): Promise<any> {
  return client.get('maintenance/check-connection').then((res) => res.data);
}
