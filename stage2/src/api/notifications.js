import { Log } from '../logger';

const BACKEND_URL = 'http://localhost:4000';

export async function fetchAllNotifications() {
  await Log('frontend', 'INFO', 'api', 'Fetching all notifications');

  const response = await fetch(`${BACKEND_URL}/notifications/all`);

  await Log('frontend', 'INFO', 'api', `Fetched all notifications with status ${response.status}`);

  if (!response.ok) {
    throw new Error('Failed to fetch all notifications');
  }

  return response.json();
}

export async function fetchTopNotifications() {
  await Log('frontend', 'INFO', 'api', 'Fetching top 10 notifications');

  const response = await fetch(`${BACKEND_URL}/notifications/top`);

  await Log('frontend', 'INFO', 'api', `Fetched top notifications with status ${response.status}`);

  if (!response.ok) {
    throw new Error('Failed to fetch top notifications');
  }

  return response.json();
}
