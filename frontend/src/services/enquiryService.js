import { apiClient, mockResponse } from './apiClient';
import { apiConfig, ENDPOINTS } from './apiConfig';
import { saveMockSubmission } from './mockStore';

/**
 * Event enquiries (Book an Event form).
 * This creates an ENQUIRY / booking request — not a confirmed booking or payment.
 */
export const enquiryService = {
  async create(enquiry) {
    if (apiConfig.useMock) {
      const record = saveMockSubmission('enquiries', enquiry, 'SBE');
      return mockResponse({ referenceId: record.referenceId, status: 'new', mock: true });
    }
    return apiClient.post(ENDPOINTS.enquiries, enquiry);
  },
};
