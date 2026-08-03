import { View, Text, Image, StyleSheet } from "react-native";

export default function SplashScreen() {
  return (
    <View style={styles.container}>

      <View style={styles.logoContainer}>
        <Image
          source={require("../assets/logo.png")}
          style={styles.logo}
        />
      </View>

      <Text style={styles.title}>
        Sehtifit
      </Text>

      <Text style={styles.subtitle}>
        Smart Fitness & Nutrition
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#11140f",
    justifyContent: "center",
    alignItems: "center",
  },

  logoContainer: {
    width: 170,
    height: 170,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1a1d17",
    shadowColor: "#a2d582",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },

  logo: {
    width: 140,
    height: 140,
    resizeMode: "contain",
  },

  title: {
    marginTop: 30,
    fontSize: 34,
    fontWeight: "bold",
    color: "#a2d582",
    letterSpacing: 1,
  },

  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: "#8c9384",
  },

});