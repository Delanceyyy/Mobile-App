import { StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}> excuse me </Text>
    </View>
  );
}

const styles =  StyleSheet.create({
  container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#144c90ff", 
  },
  text: {
    color: "#831313ff",
    fontSize: 30,
    fontWeight: "bold",
  },
});