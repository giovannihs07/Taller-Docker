export class ApiError extends Error {
  constructor(message, status, details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

export async function parseApiError(response) {
  const contentType = response.headers.get('content-type') ?? '';

  if (contentType.includes('application/json')) {
    const data = await response.json();

    if (data.errors) {
      const messages = Object.values(data.errors).join('. ');
      return new ApiError(messages, response.status, data.errors);
    }

    return new ApiError(data.message ?? 'Error en la solicitud', response.status, data);
  }

  const text = await response.text();
  return new ApiError(text || 'Error en la solicitud', response.status);
}
