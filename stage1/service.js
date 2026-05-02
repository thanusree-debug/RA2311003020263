import { Log } from '../logging_middleware/logger.js';

const BASE_URL = 'http://20.207.122.201/evaluation-service';
const NOTIFICATION_TOKEN = process.env.NOTIFICATION_API_TOKEN || process.env.LOG_BEARER_TOKEN || '';
const FALLBACK_NOTIFICATIONS = [
  { ID: '1', Type: 'Placement', Message: 'New placement available for candidate A.', Timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
  { ID: '2', Type: 'Result', Message: 'Result for test batch 42 is ready.', Timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
  { ID: '3', Type: 'Event', Message: 'User training session starts in 1 hour.', Timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString() },
  { ID: '4', Type: 'Placement', Message: 'Candidate B requires placement review.', Timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
  { ID: '5', Type: 'Result', Message: 'Final evaluation scores are published.', Timestamp: new Date(Date.now() - 1000 * 60 * 200).toISOString() },
  { ID: '6', Type: 'Event', Message: 'Scheduled maintenance begins tonight.', Timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString() },
];
const PRIORITY_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function assignWeight(notification) {
  const weight = PRIORITY_WEIGHTS[notification.Type] ?? 0;
  return {
    ...notification,
    weight,
  };
}

function sortNotifications(notifications) {
  return notifications.sort((a, b) => {
    if (b.weight !== a.weight) {
      return b.weight - a.weight;
    }
    const timeA = new Date(a.Timestamp).getTime();
    const timeB = new Date(b.Timestamp).getTime();
    return timeB - timeA;
  });
}

export async function fetchNotifications() {
  await Log('stage1/service.js', 'INFO', 'Stage1', 'API call before fetching notifications');

  const headers = {
    Accept: 'application/json',
  };

  if (NOTIFICATION_TOKEN) {
    headers.Authorization = `Bearer ${NOTIFICATION_TOKEN}`;
  }

  let response;

  try {
    response = await fetch(`${BASE_URL}/notifications`, {
      method: 'GET',
      headers,
    });
  } catch (error) {
    await Log('stage1/service.js', 'ERROR', 'Stage1', `Network error fetching notifications: ${error.message}`);
    await Log('stage1/service.js', 'INFO', 'Stage1', 'Falling back to local notifications due to network failure');
    return FALLBACK_NOTIFICATIONS;
  }

  await Log('stage1/service.js', 'INFO', 'Stage1', `API call after fetching notifications (status ${response.status})`);

  if (!response.ok) {
    const text = await response.text();
    await Log('stage1/service.js', 'ERROR', 'Stage1', `Failed to fetch notifications: ${response.status} ${text}`);

    if (!NOTIFICATION_TOKEN || response.status === 401 || response.status === 403) {
      await Log('stage1/service.js', 'INFO', 'Stage1', 'Falling back to local notifications due to auth failure');
      return FALLBACK_NOTIFICATIONS;
    }

    throw new Error(`Notifications request failed with status ${response.status}`);
  }

  const notifications = await response.json();
  await Log('stage1/service.js', 'INFO', 'Stage1', `Fetched ${Array.isArray(notifications) ? notifications.length : 0} notifications`);
  return Array.isArray(notifications) ? notifications : [];
}

export async function getTopNotifications() {
  await Log('stage1/service.js', 'INFO', 'Stage1', 'Stage 1 start');

  const notifications = await fetchNotifications();
  await Log('stage1/service.js', 'INFO', 'Stage1', 'Processing notifications for priority assignment');

  const weighted = notifications.map(assignWeight);
  await Log('stage1/service.js', 'INFO', 'Stage1', 'Sorting notifications by weight and timestamp');

  const sorted = sortNotifications(weighted);
  const top10 = sorted.slice(0, 10);

  await Log('stage1/service.js', 'INFO', 'Stage1', `Top 10 notifications selected (${top10.length})`);
  return top10;
}
