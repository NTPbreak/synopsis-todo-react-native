import { API_ENDPOINTS } from "@/constants/api";
import { apiClient } from "@/lib/apiClient";
import Post from "@/models/post";
export const PostServices = {
   fetchPostsForUser: async (userId: number) => {
      try {
         const posts = await apiClient.get(`${API_ENDPOINTS.USERS}/${userId}/${API_ENDPOINTS.POSTS}`) as Array<Post>;
         return { succes: true, data: posts };
      } catch (error) {
         //@ts-ignore
         return { success: false, error: error.message }
      }
   }
   ,
   addPostForUser: async (postData: any) => {
      try {
         const data = await apiClient.post(`${API_ENDPOINTS.POSTS}`, postData);
         console.log(data);
         return { success: true, message: 'Post bien ajouté', data: data }
      } catch (error) {
         //@ts-ignore
         return { success: false, error: error.message };
      }
   }
}