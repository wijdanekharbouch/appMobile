import { useState } from "react";
import { Text, TextInput, TouchableOpacity, View, StyleSheet } from "react-native";
import api from "../../services/api";
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSafeAreaInsets } from "react-native-safe-area-context";


export default function Question2({ navigation, route }) {
    const insets = useSafeAreaInsets();
    const [height, setHeight] = useState('');
    const [weight, setWeight] = useState('');
    const [goalWeight, setGoalWeight] = useState('');
    const { name, age, gender } = route.params;

    const handleQuestion2 = async () => {
        navigation.navigate('Question3', {
            name,
            age,
            gender,
            height,
            weight,
            goalWeight
        });
    }

    return (
        <SafeAreaView
            edges={["top", "bottom", "left", "right"]}
            style={{flex: 1,backgroundColor: "#11140f",}}
        >
        <View style={styles.container}>

            {/* En-tête */}
            <View style={styles.topRow}>
                <Text style={styles.brand}>Sehtifit</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Question1')}>
                    <Ionicons name="close" size={26} color="#a2d582" />
                </TouchableOpacity>
            </View>

            <View style={styles.titleRow}>
                <Text style={styles.headline}>Vos Mesures</Text>
                <Text style={styles.stepLabel}>Étape 2 sur 4</Text>
            </View>
            <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: '50%' }]} />
            </View>

            <View style={styles.content}>
                <Text style={styles.sectionLabel}>MESURES PHYSIQUES</Text>

                {/* Taille */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Taille (cm)</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="175"
                        placeholderTextColor="#8c9384"
                        keyboardType="numeric"
                        onChangeText={setHeight}
                    />
                </View>

                {/* Poids */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Poids (kg)</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="82"
                        placeholderTextColor="#8c9384"
                        keyboardType="numeric"
                        onChangeText={setWeight}
                    />
                </View>

                {/* Cible */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Cible (kg)</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="75"
                        placeholderTextColor="#8c9384"
                        keyboardType="numeric"
                        onChangeText={setGoalWeight}
                    />
                </View>
            </View>

            {/* Bouton continuer */}
            <View style={[
                styles.footer,
                { paddingBottom: insets.bottom + 20 }
            ]}>
                <TouchableOpacity style={styles.continueButton} activeOpacity={0.85} onPress={handleQuestion2}>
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
    },
    topRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    brand: {
        fontSize: 24,
        fontWeight: "700",
        color: "#a2d582",
    },
    titleRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        marginBottom: 12,
    },
    headline: {
        fontSize: 22,
        fontWeight: "700",
        color: "#e2e3da",
    },
    stepLabel: {
        fontSize: 13,
        fontWeight: "600",
        color: "#a2d582",
    },
    progressTrack: {
        height: 4,
        backgroundColor: "#282b25",
        marginHorizontal: 20,
        borderRadius: 999,
        overflow: "hidden",
        marginBottom: 28,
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
    sectionLabel: {
        fontSize: 12,
        fontWeight: "700",
        letterSpacing: 1,
        color: "#8c9384",
        marginBottom: 16,
    },
    fieldGroup: {
        marginBottom: 20,
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#e2e3da",
        marginBottom: 8,
    },
    input: {
        height: 56,
        borderRadius: 12,
        backgroundColor: "#1e201b",
        paddingHorizontal: 16,
        color: "#e2e3da",
        fontSize: 16,
    },
    footer: {
        paddingHorizontal: 20,
        paddingVertical: 20,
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