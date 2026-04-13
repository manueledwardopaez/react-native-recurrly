import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function SignIn() {
  return (
    <View>
      <Text>Sign Up</Text>
      <Link href="/(auth)/sign-in">Already have an account? Sign in</Link>
    </View>
  );
}
