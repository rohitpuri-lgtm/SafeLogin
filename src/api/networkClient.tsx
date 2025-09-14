export default class NetworkClient {
  static async post(url: string, body: object, headers: object = {}) {
    const defaultHeaders = {
      'Content-Type': 'application/json',
      'x-api-key': 'reqres-free-v1',
      ...headers,
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: defaultHeaders,
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Network request failed');
    }

    return response.json();
  }
}
