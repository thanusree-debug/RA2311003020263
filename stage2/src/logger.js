const BACKEND_LOG_URL = 'http://localhost:4000/logs';

export async function Log(stack, level, packageName, message) {
  try {
    await fetch(BACKEND_LOG_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ stack, level, package: packageName, message }),
    });
  } catch (error) {
    // Fail silently for frontend logging.
  }
}
