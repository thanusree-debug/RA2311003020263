import { Log } from '../logging_middleware/logger.js';
import { getTopNotifications } from './service.js';

async function runStage1() {
  await Log('stage1/index.js', 'INFO', 'Stage1', 'Stage 1 execution started');

  try {
    const topNotifications = await getTopNotifications();
    console.table(topNotifications);
    await Log('stage1/index.js', 'INFO', 'Stage1', 'Stage 1 execution completed successfully');
  } catch (error) {
    await Log('stage1/index.js', 'ERROR', 'Stage1', `Stage 1 execution failed: ${error.message}`);
    console.error('Stage 1 error:', error.message);
  }
}

runStage1();
