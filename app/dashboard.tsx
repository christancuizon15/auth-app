import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function Dashboard() {
  const router = useRouter();
  const { email, setIsLoggedIn } = useAuth();

  return (
    <LinearGradient colors={["#0f2027", "#2c5364"]} style={styles.container}>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.email}>{email}</Text>

      <TouchableOpacity
        style={styles.card}
        onPress={() => router.push("/profile")}
      >
        <Ionicons name="person-outline" size={24} />
        <Text style={styles.cardText}>Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.card, { backgroundColor: "#ff4d4d" }]}
        onPress={() => {
          setIsLoggedIn(false);
          router.replace("/login");
        }}
      >
        <Ionicons name="log-out-outline" size={24} />
        <Text style={styles.cardText}>Logout</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
  },
  email: {
    color: "#ccc",
    marginBottom: 30,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "bold",
  },
});