import { useAuth } from "@/context/AuthContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, RefreshControl, Text, View } from "react-native";
import PageContainer from "../../components/PageContainer";

const stats = [
  { label: "Tasks", value: 12 },
  { label: "Completed", value: 8 },
  { label: "Pending", value: 4 },
];

export default function Home() {
  const { user, logout } = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();
  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };
  return (
    <PageContainer>
      <Text className="text-2xl font-bold text-gray-900 dark:text-white">
        Welcome Shailesh 👋
      </Text>
      <Text className="text-gray-500 mt-1">Welcome back, {user?.email}</Text>
      <View className="bg-white dark:bg-gray-900 rounded-xl p-4 mt-6 shadow">
        <Text className="text-lg font-semibold text-gray-900 dark:text-white">
          Quick Actions
        </Text>

        <Text className="text-gray-500 mt-2">This is your dashboard area.</Text>
      </View>
      <View className="flex-row justify-between mt-3 mb-6">
        {stats.map((item) => (
          <View
            key={item.label}
            className="bg-white dark:bg-gray-900 p-4 rounded-xl w-[30%]"
          >
            <Text className="text-lg font-bold">{item.value}</Text>
            <Text className="text-gray-500 text-sm">{item.label}</Text>
          </View>
        ))}
      </View>
      <FlatList
        data={[1, 2, 3, 4]}
        keyExtractor={(item) => item.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <View className="bg-white dark:bg-gray-900 p-4 mb-3 rounded-xl">
            <Text className="font-medium">Item #{item}</Text>
          </View>
        )}
      />
      {/* <View className="flex-1 justify-center items-center bg-white">
        </View> */}
      {/* <Text className="text-xl font-semibold">Welcome {user?.email}</Text> */}

      {/* <Pressable
        onPress={handleLogout}
        className="mt-6 bg-red-500 px-6 py-3 rounded-xl"
        >
        <Text className="text-white font-semibold">Logout</Text>
        </Pressable> */}
    </PageContainer>
  );
}
