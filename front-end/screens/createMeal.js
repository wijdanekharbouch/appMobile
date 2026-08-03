import { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View, ScrollView, StyleSheet } from "react-native";
import api from "../services/api";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from "@react-navigation/native";
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'react-native';
import { Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';


export default function CreateMeal({ navigation, route }) {
    const [user, setUser] = useState(null);
    const [nomRecipe, setNomRecipe] = useState('');
    const [imageRecipe, setImageRecipe] = useState('');
    const [descriptionRecipe, setDescriptionRecipe] = useState('');


    const getUser = async () => {
        try {
            const userData = await AsyncStorage.getItem('user');
            if (userData) {
                const parseUser = JSON.parse(userData);
                setUser(parseUser);
            }
        } catch (error) {
            console.log(error);
        }
    }



    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setImageRecipe(result.assets[0].uri);
        }
    };

    const takePhoto = async () => {

        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
            alert("Permission refusée");
            return;
        }

        const result = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            quality: 1,
        });

        if (!result.canceled) {
            setImageRecipe(result.assets[0].uri);
        }
    };

    const showImageOptions = () => {
        Alert.alert(
            "Photo de recette",
            "Choisir une option",
            [
                {
                    text: "Prendre une photo",
                    onPress: takePhoto
                },
                {
                    text: "Choisir depuis la galerie",
                    onPress: pickImage
                },
                {
                    text: "Annuler",
                    style: "cancel"
                }
            ]
        );
    };


    const createRecipe = async () => {
        try {
            const data = {
                user_id: user.id,
                nom: nomRecipe,
                description: descriptionRecipe,
                image: imageRecipe
            };

            const res = await api.post('/fitness-recipe', data);
            console.log(res.data);

            navigation.navigate('AddIngredient', {
                recipeId: res.data.id
            });

        } catch (error) {
            console.log(error.response?.data)
        }

    }

    useEffect(() => {
        getUser();
    }, []);



    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* En-tête */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Ionicons name="chevron-back" size={24} color="#e2e3da" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Ajouter un repas</Text>
                    <View style={{ width: 40 }} />
                </View>

                {/* Photo */}
                <TouchableOpacity style={styles.imagePicker} onPress={showImageOptions} activeOpacity={0.85}>
                    {imageRecipe ? (
                        <Image source={{ uri: imageRecipe }} style={styles.previewImage} />
                    ) : (
                        <View style={styles.imagePlaceholder}>
                            <Ionicons name="camera-outline" size={36} color="#a2d582" />
                            <Text style={styles.imagePlaceholderText}>Ajouter une photo</Text>
                        </View>
                    )}
                    {!!imageRecipe && (
                        <View style={styles.editImageBadge}>
                            <Ionicons name="camera" size={16} color="#133800" />
                        </View>
                    )}
                </TouchableOpacity>

                {/* Nom */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Nom de recette</Text>
                    <TextInput
                        style={styles.input}
                        value={nomRecipe}
                        onChangeText={setNomRecipe}
                        placeholder="Ex: Bowl de saumon"
                        placeholderTextColor="#8c9384"
                    />
                </View>

                {/* Description */}
                <View style={styles.fieldGroup}>
                    <Text style={styles.label}>Description de recette</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        value={descriptionRecipe}
                        onChangeText={setDescriptionRecipe}
                        placeholder="Décrivez votre recette..."
                        placeholderTextColor="#8c9384"
                        multiline
                        textAlignVertical="top"
                    />
                </View>

                {/* Bouton ajouter */}
                <TouchableOpacity style={styles.submitButton} activeOpacity={0.85} onPress={createRecipe}>
                    <Text style={styles.submitButtonText}>Ajouter</Text>
                    <Ionicons name="arrow-forward" size={20} color="#133800" />
                </TouchableOpacity>

            </ScrollView>
        </View>
    )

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
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 24,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#1e201b",
        alignItems: "center",
        justifyContent: "center",
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#e2e3da",
    },
    imagePicker: {
        width: '100%',
        height: 200,
        borderRadius: 18,
        backgroundColor: "#1e201b",
        borderWidth: 1,
        borderColor: "#282b25",
        borderStyle: "dashed",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 24,
        overflow: "hidden",
    },
    imagePlaceholder: {
        alignItems: "center",
        gap: 8,
    },
    imagePlaceholderText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#a2d582",
    },
    previewImage: {
        width: '100%',
        height: '100%',
    },
    editImageBadge: {
        position: "absolute",
        bottom: 10,
        right: 10,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#a2d582",
        alignItems: "center",
        justifyContent: "center",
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
        borderWidth: 1,
        borderColor: "#42493d",
        paddingHorizontal: 16,
        color: "#e2e3da",
        fontSize: 16,
    },
    textArea: {
        height: 120,
        paddingTop: 14,
    },
    submitButton: {
        height: 56,
        borderRadius: 12,
        backgroundColor: "#a2d582",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        marginTop: 8,
    },
    submitButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#133800",
    },
});