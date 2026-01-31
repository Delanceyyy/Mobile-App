import { Link, Stack } from "expo-router";
import { StyleSheet, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <>
        <Stack.Screen options={{ title: "ooops! not found anything"}} />
        <View style={styles.container}>
            <Link href="/" style={styles.button}>Go back to Home screen!</Link>
        </View>
    </>
  );
}

const styles =  StyleSheet.create({
  container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#144c90ff", 
  },
  button: {
    fontSize: 20,
    textDecorationLine: "underline",
    color: "#fff",
  },
});