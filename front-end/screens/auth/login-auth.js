import { useState } from "react";
import { Text, TextInput, View, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import api from "../../services/api";
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginAuth({ navigation }) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async () => {
        try {
            const res = await api.post('/login', {
                email,
                password
            });

            await AsyncStorage.setItem(
            'user',
            JSON.stringify(res.data.user)
        );

            if(res.data.hasProfile){
            navigation.replace('NavTabs'); // ou HomeScreen
        }else{
            navigation.replace('Question1');
        }

        } catch (error) {
            console.log(error.response?.data);
            alert(error.response?.data?.message || 'Erreur login');
        }
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <TouchableOpacity style={styles.closeButton} onPress={() => navigation.navigate('Home')}>
                <Ionicons name="close" size={30} color="#a2d582" />
            </TouchableOpacity>

            {/* En-tête */}
            <View style={styles.header}>
                <Text style={styles.brand}>Sehtifit</Text>
                <Text style={styles.brandSubtitle}>L'excellence au service de votre corps.</Text>
            </View>

            {/* Carte de connexion */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Welcome Back</Text>
                <Text style={styles.cardSubtitle}>Connectez-vous pour continuer votre progression.</Text>

                {/* Email */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Email</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={styles.input}
                            placeholder="nom@exemple.com"
                            placeholderTextColor="#8c9384"
                            autoCapitalize="none"
                            keyboardType="email-address"
                            onChangeText={setEmail}
                        />
                    </View>
                </View>

                {/* Mot de passe */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Mot de passe</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            style={[styles.input, { flex: 1 }]}
                            placeholder="••••••••"
                            placeholderTextColor="#8c9384"
                            secureTextEntry={!showPassword}
                            onChangeText={setPassword}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                            <Ionicons
                                name={showPassword ? "eye-off-outline" : "eye-outline"}
                                size={20}
                                color="#c2c9b9"
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                <TouchableOpacity style={styles.forgotPassword} onPress={()=>alert('en le fait plus tard')}>
                    <Text style={styles.forgotPasswordText}>Mot de passe oublié ?</Text>
                </TouchableOpacity>

                {/* Bouton de connexion */}
                <TouchableOpacity style={styles.loginButton} activeOpacity={0.85} onPress={handleLogin}>
                    <Text style={styles.loginButtonText}>Sehtifit Login</Text>
                </TouchableOpacity>

                {/* Lien inscription */}
                <View style={styles.registerRow}>
                    <Text style={styles.registerText}>Pas encore de compte ? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('RegisterAuth')}>
                        <Text style={styles.registerLink}>S'inscrire</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Séparateur */}
            <View style={styles.dividerRow}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OU</Text>
                <View style={styles.dividerLine} />
            </View>

            {/* Connexion sociale */}
            <View style={styles.socialRow}>
                <TouchableOpacity style={styles.socialButton}>
                    <Text style={styles.socialButtonText}>Apple</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                    <Text style={styles.socialButtonText}>Google</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#11140f",
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 40,
        alignItems: "center",
    },
    closeButton: {
        position: "absolute",
        top: 20,
        left: 20,
        zIndex: 10,
    },
    header: {
        alignItems: "center",
        marginBottom: 32,
    },
    brand: {
        fontSize: 28,
        fontWeight: "700",
        color: "#a2d582",
        marginBottom: 6,
    },
    brandSubtitle: {
        fontSize: 16,
        color: "#c2c9b9",
    },
    card: {
        width: "100%",
        maxWidth: 420,
        backgroundColor: "rgba(30,32,27,0.85)",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.08)",
        padding: 24,
    },
    cardTitle: {
        fontSize: 24,
        fontWeight: "600",
        color: "#e2e3da",
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: 14,
        color: "#c2c9b9",
        marginBottom: 20,
    },
    fieldGroup: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#e2e3da",
        marginBottom: 8,
        marginLeft: 4,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        height: 56,
        backgroundColor: "#1A1A1A",
        borderWidth: 1,
        borderColor: "rgba(140,147,132,0.3)",
        borderRadius: 8,
        paddingHorizontal: 16,
    },
    input: {
        flex: 1,
        color: "#e2e3da",
        fontSize: 16,
    },
    forgotPassword: {
        alignSelf: "flex-end",
        marginTop: -8,
        marginBottom: 16,
    },
    forgotPasswordText: {
        fontSize: 12,
        color: "#a2d582",
    },
    loginButton: {
        height: 56,
        borderRadius: 8,
        backgroundColor: "#a2d582",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 8,
    },
    loginButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#133800",
    },
    registerRow: {
        flexDirection: "row",
        justifyContent: "center",
        marginTop: 20,
    },
    registerText: {
        fontSize: 16,
        color: "#c2c9b9",
    },
    registerLink: {
        fontSize: 14,
        fontWeight: "600",
        color: "#a2d582",
        textDecorationLine: "underline",
    },
    dividerRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        width: "100%",
        maxWidth: 420,
        marginVertical: 32,
        opacity: 0.5,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: "#42493d",
    },
    dividerText: {
        fontSize: 12,
        color: "#c2c9b9",
    },
    socialRow: {
        flexDirection: "row",
        gap: 16,
        width: "100%",
        maxWidth: 420,
    },
    socialButton: {
        flex: 1,
        height: 48,
        borderRadius: 8,
        backgroundColor: "rgba(30,32,27,0.85)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.08)",
        alignItems: "center",
        justifyContent: "center",
    },
    socialButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#e2e3da",
    },
});