import { API_BASE_URL } from "@/constants/api";

export const apiClient = {
    async get(endPoint: string) {
        const response = await fetch(`${API_BASE_URL}${endPoint}`);
        return response.json();
    },

    async post(endpoint: string, data: []) {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: "post",
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
            body: JSON.stringify(data)
        })
        return response.json();
    },

    async put(endpoint: string, data: []) {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        return response.json();

    },
    async delete(endpoint: string) {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'DELETE',
        });
        return response.json();
    }
}