import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../services/api";
import { Ionicons } from "@expo/vector-icons";
import { Picker } from '@react-native-picker/picker';

export default function EditProfile({ route, navigation }) {

  const { profile } = route.params;

  const [username, setUsername] = useState(profile.username || "");
  const [age, setAge] = useState(String(profile.age || ""));
  const [height, setHeight] = useState(String(profile.height || ""));
  const [weight, setWeight] = useState(String(profile.weight || ""));
  const [goalWeight, setGoalWeight] = useState(String(profile.goal_weight || ""));
  const [goal, setGoal] = useState(profile.goal || "");
  const [activityLevel, setActivityLevel] = useState(profile.activity_level || "");
  const [trainingDays, setTrainingDays] = useState(String(profile.training_days || ""));

  const handleUpdate = async () => {
    try {

      const userData = await AsyncStorage.getItem("user");
      const user = JSON.parse(userData);

      await api.put(`/profile/${user.id}`, {
        username,
        age,
        height,
        weight,
        goal_weight: goalWeight,
        goal,
        activity_level: activityLevel,
        training_days: trainingDays,
      });

      Alert.alert(
        "Succès",
        "Profil mis à jour avec succès"
      );

      navigation.goBack();

    } catch (error) {
      console.log(error.response?.data);
      Alert.alert("Erreur", "Impossible de modifier le profil");
      console.log("STATUS:", error.response?.status);
      console.log("DATA:", error.response?.data);
    }
  };

  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#e2e3da" />
        </TouchableOpacity>

        <Text style={styles.title}>
          Modifier Profil
        </Text>
      </View>

      <View style={styles.card}>

        <Text style={styles.label}>Username</Text>
        <TextInput
          value={username}
          onChangeText={setUsername}
          style={styles.input}
        />

        <Text style={styles.label}>Age</Text>
        <TextInput
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>Taille (cm)</Text>
        <TextInput
          value={height}
          onChangeText={setHeight}
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>Poids (kg)</Text>
        <TextInput
          value={weight}
          onChangeText={setWeight}
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>Poids Objectif</Text>
        <TextInput
          value={goalWeight}
          onChangeText={setGoalWeight}
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>Objectif</Text>

        <View style={styles.pickerContainer}>
        <Picker
            selectedValue={goal}
            onValueChange={(value) => setGoal(value)}
        >
            <Picker.Item label="Perdre du poids" value="lose_weight" />
            <Picker.Item label="Prendre du poids" value="gain_weight" />
            <Picker.Item label="Maintenir le poids" value="maintain_weight" />
        </Picker>
        </View>

        <Text style={styles.label}>Niveau d'activité</Text>

        <View style={styles.pickerContainer}>
        <Picker
            selectedValue={activityLevel}
            onValueChange={(value) => setActivityLevel(value)}
        >
            <Picker.Item label="Débutant" value="beginner" />
            <Picker.Item label="Intermédiaire" value="intermediate" />
            <Picker.Item label="Avancé" value="advanced" />
        </Picker>
        </View>

        <Text style={styles.label}>Jours d'entraînement</Text>
        <Picker
            selectedValue={trainingDays}
            onValueChange={(value) => setTrainingDays(value)}
            >
            <Picker.Item label="2 jours" value="2" />
            <Picker.Item label="3 jours" value="3" />
            <Picker.Item label="4 jours" value="4" />
            
        </Picker>

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleUpdate}
        >
          <Text style={styles.saveButtonText}>
            Sauvegarder
          </Text>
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

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    padding: 20,
    marginTop: 30,
  },

  title: {
    color: "#e2e3da",
    fontSize: 22,
    fontWeight: "bold",
  },

  card: {
    margin: 20,
    padding: 20,
    backgroundColor: "#1a1d18",
    borderRadius: 20,
  },

  label: {
    color: "#a2d582",
    marginBottom: 8,
    marginTop: 12,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#282b25",
    color: "#fff",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },

  saveButton: {
    backgroundColor: "#a2d582",
    marginTop: 25,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  saveButtonText: {
    color: "#133800",
    fontWeight: "bold",
    fontSize: 16,
  },
  pickerContainer: {
  backgroundColor: '#1b1f17',
  borderRadius: 12,
  marginBottom: 15,
  overflow: 'hidden',
},
});