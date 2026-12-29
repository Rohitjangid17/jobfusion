import apiService from "./api.service";

export const commonService = {
    // GET request
    get: async <T>(url: string, params?: object): Promise<T> => {
        const response = await apiService.get<T>(url, { params });
        return response.data;
    },

    // POST request
    post: async <T>(url: string, payload?: unknown): Promise<T> => {
        const response = await apiService.post<T>(url, payload);
        return response.data;
    },

    // PUT request
    put: async <T>(url: string, payload?: unknown): Promise<T> => {
        const response = await apiService.put<T>(url, payload);
        return response.data;
    },

    // PATCH request
    patch: async <T>(url: string, payload?: unknown): Promise<T> => {
        const response = await apiService.patch<T>(url, payload);
        return response.data;
    },

    // DELETE request
    delete: async <T>(url: string, params?: object): Promise<T> => {
        const response = await apiService.delete<T>(url, { params });
        return response.data;
    }
};
