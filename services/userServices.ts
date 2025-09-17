import { API_ENDPOINTS } from '@/constants/api';
import { apiClient } from '@/lib/apiClient';
import { User } from '@/models/user';

export const UserServices = {
    fetchUsers: async () => {
        try {
            const users = await apiClient.get(API_ENDPOINTS.USERS);
            return { success: true, data: users as Array<User> };
        } catch (error) {
            // @ts-ignore
            return { success: false, error: error.message };
        }
    },
    fetchUserById: async (userId: number) => {
        try {
            const user = await apiClient.get(`${API_ENDPOINTS.USERS}/${userId}`);

        } catch (error) {

        }
    },
    deleteUser: async (userId: number) => {
        try {
            await apiClient.delete(`${API_ENDPOINTS.USERS}/${userId}`);
            return { success: true, data: userId };
        } catch (error) {
            //@ts-ignore

            return { success: false, error: error.message };
        }
    },
};

export default UserServices;