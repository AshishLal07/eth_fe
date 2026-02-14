import { apiClient } from './api';
import { API_ENDPOINTS } from '@/constants';
import type { IEmployee, ICreateEmployeeRequest, IPaginatedResponse } from '@/types';

export const employeeService = {
  async getAll(page = 1, size = 10): Promise<IPaginatedResponse<IEmployee>> {
    const response = await apiClient.get<IPaginatedResponse<IEmployee>>(
      API_ENDPOINTS.EMPLOYEES.LIST,
      {
        params: { page, size },
      }
    );
    return response.data;
  },

  async getById(id: string): Promise<IEmployee> {
    const response = await apiClient.get<IEmployee>(API_ENDPOINTS.EMPLOYEES.GET(id));
    return response.data;
  },

  async create(data: ICreateEmployeeRequest): Promise<IEmployee> {
    const response = await apiClient.post<IEmployee>(API_ENDPOINTS.EMPLOYEES.CREATE, data);
    return response.data;
  },

  async update(id: string, data: Partial<ICreateEmployeeRequest>): Promise<IEmployee> {
    const response = await apiClient.put<IEmployee>(API_ENDPOINTS.EMPLOYEES.UPDATE(id), data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.EMPLOYEES.DELETE(id));
  },
};
