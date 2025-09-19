import CardPost from "@/components/posts/CardPost";
import FloatingButton from "@/components/ui/FloatingButton";
import Text from "@/components/ui/Text";
import UserDetails from "@/components/users/UserDetails";
import Post from "@/models/post";
import { PostServices } from "@/services/postServices";
import { router, useLocalSearchParams } from "expo-router";
import { Plus } from "lucide-react-native";
import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, RefreshControl, View } from "react-native";
export default function Index() {
  const { id, user } = useLocalSearchParams();
  //@ts-ignore
  const userParsed = JSON.parse(user) as { name: string, email: string, numero: string };
  const [posts, setPosts] = useState<Array<Post> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const loadPosts = async () => {
    setLoading(true);
    const postsFetch = await PostServices.fetchPostsForUser(parseInt(id[0]));
    setPosts(postsFetch?.data as Array<Post> || []);
    setLoading(false);
  }
  useEffect(() => {
    loadPosts();
  }, [])

  const onRefresh = useCallback(() => {
    loadPosts();
  }, []); if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1, justifyContent: 'center' }} />;
  }

  if (error) {
    return <View className="p-3 flex-1 justify-center items-center"><Text color="danger">{error}</Text></View>;
  }

  return (
    <View className="p-3 flex-1 bg-white">
      <UserDetails name={userParsed.name} email={userParsed.email} numero={userParsed.numero} className="flex flex-row justify-between items-center my-4">
        <View className="rounded-lg py-3 p-2 bg-zinc-100">
          <Text variant="caption">Voir plus</Text>
        </View>
      </UserDetails>
      <Text className="my-2" variant="caption">Post ({posts && posts?.length})</Text>
      <FlatList data={posts} keyExtractor={(item) => item.id ? item.id.toString() : ''}
        refreshControl={
          <RefreshControl onRefresh={onRefresh} refreshing={loading} ></RefreshControl>
        }
        renderItem={({ item }) =>
        //@ts-ignore
        (<CardPost title={item.title} category={item.category} datePublish={item.publishedAt ?? ''} status={item.status === 'published' ? 'publié' : 'non publié'} content={item && item.body} headerText="jsonplaceholder.org" imageUrl={item.image} />
        )} />
      <FloatingButton ><Plus color={'white'} onPress={() => {
        router.navigate({
          pathname: '/(post)/addPost',
          params: { userId: id }
        })
      }} /></FloatingButton>
    </View>
  );
}
