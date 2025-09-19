import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import UserDetailsActions from "@/components/users/UserDetailsAction";
import { User } from "@/models/user";
import UserServices from "@/services/userServices";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, RefreshControl, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function Index() {
  const router = useRouter();
  const [users, setUsers] = useState<Array<User> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cadance, setCadance] = useState<number>(5);
  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await UserServices.fetchUsers();
      setUsers(response.data || []);
    } catch (e) {
      setError("Impossible de charger les utilisateurs.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const onRefresh = useCallback(() => {
    loadUsers();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1, justifyContent: 'center' }} />;
  }

  if (error) {
    return <View className="p-3 flex-1 justify-center items-center"><Text color="danger">{error}</Text></View>;
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 p-3">
        <Text variant="h1" className="mt-0 mb-2 font-bold">MyHub</Text>
        <Text>Utilisateurs ({users?.length})</Text>
        {users && users.length > 0 && (
          <FlatList
            data={users.slice(0, cadance)}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <Pressable onPress={() => router.push(`/(post)?userId=${item.id}`)}>
                <UserDetailsActions name={item.name} email={item.email} numero={item.phone} id={item.id} />
              </Pressable>
            )}
            refreshControl={<RefreshControl refreshing={loading} onRefresh={onRefresh} />
            }
            ItemSeparatorComponent={() => <View className="mt-2" />}
            className="mt-2"
          />

        )}
        {users && users.length > cadance && (
          <Button onPress={() => {
            setCadance(cadance + 5)
          }}
            className="my-8"
          >
            <Text color="white">Afficher {users && ('+' + (users.length - cadance))}</Text>
          </Button>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
