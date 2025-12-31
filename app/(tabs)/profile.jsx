import PageContainer from "@/components/PageContainer";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "expo-router";
import { Alert, Pressable, Text, View } from "react-native";

export default function Profile() {
  const { user, logout } = useAuth();
  const router = useRouter();

 const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => {
            logout();
            router.replace("/login"); // 🚫 no back
          },
        },
      ]
    );
  };

  return (
    <PageContainer>
      <View className="items-center mt-8">
        <View className="w-24 h-24 rounded-full bg-blue-600 items-center justify-center">
          <Text className="text-white text-3xl">
            {user?.email?.[0]?.toUpperCase()}
          </Text>
        </View>

        <Text className="text-xl font-semibold mt-4 text-gray-900 dark:text-white">
          {user?.email}
        </Text>
      </View>

      <Pressable
        onPress={handleLogout}
        className="bg-red-500 py-4 rounded-xl mt-10"
      >
        <Text className="text-white text-center font-semibold">Logout</Text>
      </Pressable>
    </PageContainer>
  );
}
