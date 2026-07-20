const API_URL = 'http://localhost:3000/api';

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(method, path, body) {
  const headers = { 'Content-Type': 'application/json' };

  let res;
  try {
    res = await fetch(API_URL + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (e) {
    throw new ApiError('Não foi possível conectar ao servidor.', 0);
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = (data && (data.error || data.mensagem)) || ('Erro ' + res.status);
    throw new ApiError(msg, res.status);
  }
  return data;
}

const api = {
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
  put: (path, body) => request('PUT', path, body),
  del: (path) => request('DELETE', path),
  ApiError,
};

window.api = api;
