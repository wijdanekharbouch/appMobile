import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View, StyleSheet, ScrollView } from 'react-native';
import api from '../../services/api';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";

export default function RegisterAuth({ navigation }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleRegister = async () => {

        if (password.length < 6) {
            alert("le mot de passe doit contient au moins 6 caractére");
            return;
        }

        try {
            const res = await api.post('/register', {
                name,
                email,
                password
            });
            console.log(res.data);
            alert("votre inscription avec succés,vérifier votre email ");
            navigation.navigate('LoginAuth');
            // if(res.data.message){
            //     navigation.navigate('LoginAuth');
            // }

        } catch (error) {
            console.log(error.response?.data);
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
                <Text style={styles.brandSubtitle}>Rejoignez l'élite de la performance physique.</Text>
            </View>

            {/* Carte d'inscription */}
            <View style={styles.card}>

                {/* Nom */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Nom complet</Text>
                    <View style={styles.inputWrapper}>
                        <Ionicons name="person-outline" size={20} color="#8c9384" style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="kharbouch wijdane"
                            placeholderTextColor="#8c9384"
                            onChangeText={setName}
                        />
                    </View>
                </View>

                {/* Email */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Adresse e-mail</Text>
                    <View style={styles.inputWrapper}>
                        <Ionicons name="mail-outline" size={20} color="#8c9384" style={styles.inputIcon} />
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
                        <Ionicons name="lock-closed-outline" size={20} color="#8c9384" style={styles.inputIcon} />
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
                                color="#8c9384"
                            />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.helperText}>Minimum 8 caractères</Text>
                </View>

                {/* Bouton principal */}
                <TouchableOpacity style={styles.registerButton} activeOpacity={0.85} onPress={handleRegister}>
                    <Text style={styles.registerButtonText}>Créer mon compte</Text>
                </TouchableOpacity>

                {/* Séparateur */}
                <View style={styles.dividerRow}>
                    <View style={styles.dividerLine} />
                    <Text style={styles.dividerText}>OU S'INSCRIRE AVEC</Text>
                    <View style={styles.dividerLine} />
                </View>

                {/* Connexion sociale */}
                <View style={styles.socialRow}>
                    <TouchableOpacity style={styles.socialButton}>
                        <View style={styles.googleCircle}>
                            <Text style={styles.googleLetter}>G</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.socialButton}>
                        <Ionicons name="apps-outline" size={20} color="#e2e3da" />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
                <View style={styles.footerRow}>
                    <Text style={styles.footerText}>Vous avez déjà un compte ? </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('LoginAuth')}>
                        <Text style={styles.footerLink}>Se connecter</Text>
                    </TouchableOpacity>
                </View>
                <Text style={styles.legalText}>
                    En créant un compte, vous acceptez nos{" "}
                    <Text style={styles.legalLink}>Conditions d'utilisation</Text> et notre{" "}
                    <Text style={styles.legalLink}>Politique de confidentialité</Text>.
                </Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0A0A0A",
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
        fontSize: 40,
        fontWeight: "700",
        color: "#a2d582",
        letterSpacing: -0.5,
        marginBottom: 8,
    },
    brandSubtitle: {
        fontSize: 18,
        color: "#c2c9b9",
        textAlign: "center",
        maxWidth: 280,
    },
    card: {
        width: "100%",
        maxWidth: 420,
        backgroundColor: "rgba(26,26,26,0.6)",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.05)",
        padding: 24,
    },
    fieldGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#c2c9b9",
        marginBottom: 8,
        marginLeft: 4,
    },
    inputWrapper: {
        flexDirection: "row",
        alignItems: "center",
        height: 56,
        backgroundColor: "#0c0f0a",
        borderWidth: 2,
        borderColor: "rgba(140,147,132,0.3)",
        borderRadius: 8,
        paddingHorizontal: 16,
        gap: 12,
    },
    inputIcon: {
        marginRight: 0,
    },
    input: {
        flex: 1,
        color: "#e2e3da",
        fontSize: 16,
    },
    helperText: {
        fontSize: 12,
        color: "#8c9384",
        marginTop: 6,
        marginLeft: 4,
    },
    registerButton: {
        height: 56,
        borderRadius: 8,
        backgroundColor: "#a2d582",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 8,
    },
    registerButtonText: {
        fontSize: 18,
        fontWeight: "700",
        color: "#133800",
    },
    dividerRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        marginTop: 32,
        marginBottom: 20,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: "rgba(66,73,61,0.3)",
    },
    dividerText: {
        fontSize: 11,
        color: "#8c9384",
        letterSpacing: 1,
    },
    socialRow: {
        flexDirection: "row",
        gap: 16,
    },
    socialButton: {
        flex: 1,
        height: 56,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: "rgba(140,147,132,0.3)",
        alignItems: "center",
        justifyContent: "center",
    },
    googleCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    },
    googleLetter: {
        fontSize: 12,
        fontWeight: "700",
        color: "#000",
    },
    footer: {
        alignItems: "center",
        marginTop: 24,
    },
    footerRow: {
        flexDirection: "row",
        marginBottom: 8,
    },
    footerText: {
        fontSize: 16,
        color: "#c2c9b9",
    },
    footerLink: {
        fontSize: 16,
        fontWeight: "700",
        color: "#a2d582",
        textDecorationLine: "underline",
    },
    legalText: {
        fontSize: 12,
        color: "#8c9384",
        textAlign: "center",
        paddingHorizontal: 24,
        lineHeight: 18,
    },
    legalLink: {
        textDecorationLine: "underline",
    },
});