const LOG_ENDPOINT = 'http://20.207.122.201/evaluation-service/logs';

function getBearerToken() {
  if (typeof process !== 'undefined' && process?.env?.LOG_BEARER_TOKEN) {
    return process.env.LOG_BEARER_TOKEN;
  }

  if (typeof import.meta !== 'undefined' && import.meta.env?.VITE_LOG_BEARER_TOKEN) {
    return import.meta.env.VITE_LOG_BEARER_TOKEN;
  }

  return '';
}

const TOKEN = getBearerToken();

export async function Log(stack, level, packageName, message) {
  const payload = {
    stack,
    level,
    package: packageName,
    message,
    timestamp: new Date().toISOString(),
  };

  try {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (TOKEN) {
      headers.Authorization = `Bearer ${TOKEN}`;
    }

    await fetch(LOG_ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });
  } catch (error) {
    // Fail silently as required.
  }
}
