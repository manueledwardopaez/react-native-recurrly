import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function SignIn() {
  return (
    <View>
      <Text>Sign In</Text>
      <Link href="/(auth)/sign-up">Create an account</Link>
      <Link href="/">BACK to NORMAL</Link>
    </View>
  );
}
