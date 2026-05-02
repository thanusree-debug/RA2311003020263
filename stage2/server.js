import express from 'express';
import { Log } from '../logging_middleware/logger.js';
import { fetchNotifications, getTopNotifications } from '../stage1/service.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  res.header('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

app.post('/logs', async (req, res) => {
  const { stack, level, package: packageName, message } = req.body;
  await Log('stage2/server.js', 'INFO', 'Stage2', 'Frontend log received');

  try {
    await Log(stack, level, packageName, message);
    res.status(204).end();
  } catch (error) {
    await Log('stage2/server.js', 'ERROR', 'Stage2', `Failed forwarding frontend log: ${error.message}`);
    res.status(500).json({ error: 'Unable to log frontend event' });
  }
});

app.get('/notifications/top', async (req, res) => {
  await Log('stage2/server.js', 'INFO', 'Stage2', 'Endpoint /notifications/top hit');

  try {
    const topNotifications = await getTopNotifications();
    await Log('stage2/server.js', 'INFO', 'Stage2', 'Returning top notifications from endpoint');
    res.json(topNotifications);
  } catch (error) {
    await Log('stage2/server.js', 'ERROR', 'Stage2', `Endpoint failed: ${error.message}`);
    res.status(500).json({ error: 'Unable to retrieve top notifications' });
  }
});

app.get('/notifications/all', async (req, res) => {
  await Log('stage2/server.js', 'INFO', 'Stage2', 'Endpoint /notifications/all hit');

  try {
    const notifications = await fetchNotifications();
    await Log('stage2/server.js', 'INFO', 'Stage2', `Returning all notifications (${notifications.length}) from endpoint`);
    res.json(notifications);
  } catch (error) {
    await Log('stage2/server.js', 'ERROR', 'Stage2', `Endpoint failed: ${error.message}`);
    res.status(500).json({ error: 'Unable to retrieve notifications' });
  }
});

app.listen(PORT, async () => {
  await Log('stage2/server.js', 'INFO', 'Stage2', `Server started on port ${PORT}`);
  console.log(`Server is running on http://localhost:${PORT}`);
});
