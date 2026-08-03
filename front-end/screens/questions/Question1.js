import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import api from "../../services/api";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function Question1({ navigation }) {
    const insets = useSafeAreaInsets();
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [gender, setGender] = useState('');

    const handleQuestion1 = async () => {
        navigation.navigate('Question2', {
            name,
            age,
            gender
        });
    }

    return (
        <SafeAreaView
            edges={["top", "bottom", "left", "right"]}
            style={{flex: 1,backgroundColor: "#11140f",}}
        >
        <View style={styles.container}>

            {/* En-tête + progression */}
            <View style={styles.topRow}>
                <Text style={styles.brand}>Sehtifit</Text>
                <Text style={styles.stepLabel}>Étape 1 sur 4</Text>
            </View>
            <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: '25%' }]} />
            </View>

            <View style={styles.content}>
                <Text style={styles.headline}>Parlez-nous de vous</Text>
                <Text style={styles.subtitle}>Aidez-nous à personnaliser votre expérience d'entraînement d'élite.</Text>

                {/* Nom */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Nom complet</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: kharbouch wijdane"
                        placeholderTextColor="#8c9384"
                        onChangeText={setName}
                    />
                </View>

                {/* Age */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Âge</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Ex: 28"
                        placeholderTextColor="#8c9384"
                        keyboardType="numeric"
                        onChangeText={setAge}
                    />
                </View>

                {/* Genre */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Genre</Text>
                    <View style={styles.genderRow}>
                        <TouchableOpacity
                            style={[styles.genderCard, gender === 'homme' && styles.genderCardSelected]}
                            onPress={() => setGender('homme')}
                            activeOpacity={0.85}
                        >
                            <Ionicons
                                name="man-outline"
                                size={32}
                                color={gender === 'homme' ? "#a2d582" : "#c2c9b9"}
                            />
                            <Text style={[styles.genderLabel, gender === 'homme' && styles.genderLabelSelected]}>
                                Homme
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.genderCard, gender === 'femme' && styles.genderCardSelected]}
                            onPress={() => setGender('femme')}
                            activeOpacity={0.85}
                        >
                            <Ionicons
                                name="woman-outline"
                                size={32}
                                color={gender === 'femme' ? "#a2d582" : "#c2c9b9"}
                            />
                            <Text style={[styles.genderLabel, gender === 'femme' && styles.genderLabelSelected]}>
                                Femme
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Bouton continuer */}
            <View style={[
                styles.footer,
                { paddingBottom: insets.bottom + 20 }
            ]}>
                <TouchableOpacity style={styles.continueButton} activeOpacity={0.85} onPress={handleQuestion1}>
                    <Text style={styles.continueButtonText}>Continuer</Text>
                    <Ionicons name="arrow-forward" size={20} color="#133800" />
                </TouchableOpacity>
            </View>
        </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#11140f",
        // paddingTop: 60,
        // paddingTop: 25,
    },
    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    brand: {
        fontSize: 24,
        fontWeight: "700",
        color: "#a2d582",
    },
    stepLabel: {
        fontSize: 14,
        color: "#c2c9b9",
    },
    progressTrack: {
        height: 4,
        backgroundColor: "#282b25",
        marginHorizontal: 20,
        borderRadius: 999,
        overflow: "hidden",
        marginBottom: 32,
    },
    progressFill: {
        height: "100%",
        backgroundColor: "#a2d582",
        borderRadius: 999,
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    headline: {
        fontSize: 28,
        fontWeight: "700",
        color: "#e2e3da",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: "#c2c9b9",
        marginBottom: 28,
        lineHeight: 22,
    },
    fieldGroup: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#e2e3da",
        marginBottom: 8,
    },
    input: {
        height: 56,
        borderWidth: 1,
        borderColor: "#42493d",
        borderRadius: 12,
        paddingHorizontal: 16,
        color: "#e2e3da",
        fontSize: 16,
    },
    genderRow: {
        flexDirection: "row",
        gap: 12,
    },
    genderCard: {
        flex: 1,
        height: 140,
        borderRadius: 12,
        backgroundColor: "#1e201b",
        borderWidth: 1,
        borderColor: "#42493d",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    genderCardSelected: {
        borderColor: "#a2d582",
        backgroundColor: "rgba(162,213,130,0.08)",
    },
    genderLabel: {
        fontSize: 18,
        fontWeight: "700",
        color: "#c2c9b9",
    },
    genderLabelSelected: {
        color: "#e2e3da",
    },
    footer: {
        paddingHorizontal: 20,
        // paddingVertical: 20,
        // paddingBottom:45,
        paddingBottom: 20,
    },
    continueButton: {
        height: 56,
        borderRadius: 12,
        backgroundColor: "#a2d582",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },
    continueButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#133800",
    },
});