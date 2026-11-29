import { apiClient, mockResponse } from './apiClient';
import { apiConfig, ENDPOINTS } from './apiConfig';
import { saveMockSubmission } from './mockStore';

/** Contact page messages. */
export const contactService = {
  async send(message) {
    if (apiConfig.useMock) {
      const record = saveMockSubmission('contact', message, 'SBC');
      return mockResponse({ referenceId: record.referenceId, mock: true });
    }
    return apiClient.post(ENDPOINTS.contact, message);
  },
};
