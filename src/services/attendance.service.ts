import { apiClient } from './api';
import { API_ENDPOINTS } from '@/constants';
import type { IAttendance, IMarkAttendanceRequest, IPaginatedResponse } from '@/types';

export const attendanceService = {
  async getAll(page = 1, size = 10): Promise<IPaginatedResponse<IAttendance>> {
    const response = await apiClient.get<IPaginatedResponse<IAttendance>>(
      API_ENDPOINTS.ATTENDANCE.LIST,
      {
        params: { page, size },
      }
    );
    return response.data;
  },

  async getById(id: string): Promise<IAttendance> {
    const response = await apiClient.get<IAttendance>(API_ENDPOINTS.ATTENDANCE.GET(id));
    return response.data;
  },

  async create(data: IMarkAttendanceRequest): Promise<IAttendance> {
    const response = await apiClient.post<IAttendance>(API_ENDPOINTS.ATTENDANCE.CREATE, data);
    return response.data;
  },

  async update(id: string, data: Partial<IMarkAttendanceRequest>): Promise<IAttendance> {
    const response = await apiClient.put<IAttendance>(API_ENDPOINTS.ATTENDANCE.UPDATE(id), data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.ATTENDANCE.DELETE(id));
  },
};
