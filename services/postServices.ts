import { API_ENDPOINTS } from "@/constants/api";
import { apiClient } from "@/lib/apiClient";
import Post from "@/models/post";
export const PostServices = {
   fetchPostsForUser: async (userId: number) => {
      try {
         const posts = await apiClient.get(`${API_ENDPOINTS.POSTS}`) as Array<Post>;
         let postsUser = posts.filter((post: Post) => post.userId === userId);
         return { succes: true, data: postsUser };
      } catch (error) {
         //@ts-ignore
         return { success: false, error: error.message }
      }
   }
   ,
   addPostForUser: async (postData: any) => {
      try {
         await apiClient.post(`${API_ENDPOINTS.POSTS}`, postData);
         return { success: true, message: 'Post bien ajouté' }
      } catch (error) {
         //@ts-ignore
         return { success: false, error: error.message };
      }
   }
}