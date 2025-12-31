import { AuthProvider } from "@/context/AuthContext";
import { Stack } from "expo-router";
import { KeyboardAvoidingView, Platform } from "react-native";
export default function RootLayout() {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <AuthProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </AuthProvider>
    </KeyboardAvoidingView>
  );
}
