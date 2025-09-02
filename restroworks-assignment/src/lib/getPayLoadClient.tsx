import type { Payload } from 'payload';
import { initPayload } from 'payload';

// Singleton instance to avoid multiple initializations
let cachedPayload: Payload | null = null;

export const getPayloadClient = async (): Promise<Payload> => {
  if (!cachedPayload) {
     // For a frontend application, you would typically connect to a Payload API endpoint
    // This is a mock implementation since Payload CMS needs to run on a server
     throw new TypeError('Payload CMS should be initialized on the server side. Consider using Payload\'s REST API endpoints instead.');
  }
  return cachedPayload;
};