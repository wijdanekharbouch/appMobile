import { Text, View, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { Video } from 'expo-av';
import { Image } from "react-native";

export default function Home({ navigation }) {
    return (
        <View style={styles.container}>

                <Video
                    source={require('../assets/mixkit.mp4')}
                    style={StyleSheet.absoluteFillObject}
                    resizeMode="cover"
                    shouldPlay
                    isLooping
                    isMuted
                />

                {/* Overlay sombre */}
                <View style={styles.overlay} />

                <View style={styles.content}>
                    {/* ton contenu actuel */}
                </View>

            
            {/* Contenu principal poussé en bas comme dans la maquette */}
            <View style={styles.content}>

                {/* Logo + titre */}
                <View style={styles.brandRow}>
                    <View style={styles.logoBox}>
                        {/* <Ionicons name="flash" size={22} color="#133800" /> */}
                        <Image
                                  source={require("../assets/logo.png")}
                                  style={styles.logo}
                                />
                    </View>
                    <Text style={styles.brandTitle}>Sehtifit</Text>
                </View>

                {/* Slogan */}
                <Text style={styles.tagline}>
                    Transformez votre <Text style={styles.taglineAccent}>corps</Text> et votre alimentation avec l'IA.
                </Text>

                {/* Badges */}
                <View style={styles.badgeRow}>
                    <View style={styles.badge}>
                        <Ionicons name="checkmark-circle-outline" size={14} color="#a2d582" />
                        <Text style={styles.badgeText}>Performance Élite</Text>
                    </View>
                    <View style={styles.badge}>
                        <Ionicons name="nutrition-outline" size={14} color="#a2d582" />
                        <Text style={styles.badgeText}>Précision IA</Text>
                    </View>
                </View>

                {/* Boutons d'action */}
                <View style={styles.buttonGroup}>
                    <TouchableOpacity
                        style={styles.primaryButton}
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('RegisterAuth')}
                    >
                        <Text style={styles.primaryButtonText}>Créer un compte</Text>
                        <Ionicons name="arrow-forward" size={20} color="#133800" />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.secondaryButton}
                        activeOpacity={0.85}
                        onPress={() => navigation.navigate('LoginAuth')}
                    >
                        <Text style={styles.secondaryButtonText}>Connexion</Text>
                    </TouchableOpacity>
                </View>

                {/* Footer */}
                <Text style={styles.footerText}>
                    En continuant, vous acceptez nos{" "}
                    <Text style={styles.footerLink}>Conditions d'utilisation</Text>
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#11140f",
        justifyContent: "flex-end",
    },
    content: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    brandRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        marginBottom: 12,
    },
    // logoBox: {
    //     width: 40,
    //     height: 40,
    //     borderRadius: 12,
    //     backgroundColor: "",
    //     alignItems: "center",
    //     justifyContent: "center",
    // },


    logoBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: "#1b1f18",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#2e332b",
},
    brandTitle: {
        fontSize: 28,
        fontWeight: "700",
        color: "#e2e3da",
        letterSpacing: -0.3,
    },
    tagline: {
        fontSize: 24,
        fontWeight: "600",
        lineHeight: 32,
        color: "#e2e3da",
        maxWidth: 320,
        marginBottom: 16,
    },
    taglineAccent: {
        color: "#a2d582",
    },
    badgeRow: {
        flexDirection: "row",
        gap: 8,
        marginBottom: 32,
    },
    badge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 999,
        backgroundColor: "#282b25",
    },
    badgeText: {
        fontSize: 12,
        fontWeight: "500",
        letterSpacing: 0.5,
        color: "#c2c9b9",
    },
    buttonGroup: {
        gap: 12,
    },
    primaryButton: {
        height: 56,
        borderRadius: 12,
        backgroundColor: "#a2d582",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    primaryButtonText: {
        fontSize: 14,
        fontWeight: "600",
        letterSpacing: 0.3,
        color: "#133800",
    },
    secondaryButton: {
        height: 56,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#42493d",
        alignItems: "center",
        justifyContent: "center",
    },
    secondaryButtonText: {
        fontSize: 14,
        fontWeight: "600",
        letterSpacing: 0.3,
        color: "#e2e3da",
    },
    footerText: {
        marginTop: 32,
        textAlign: "center",
        fontSize: 12,
        color: "#c2c9b9",
        opacity: 0.6,
    },
    footerLink: {
        textDecorationLine: "underline",
    },
    overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
},

logo: {
    width: 30,
    height: 30,
    resizeMode: "contain",
},
});