import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as FileSystem from 'expo-file-system';
import { useNavigation } from 'expo-router';

export default function RecipeDetail() {
  const { id } = useLocalSearchParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
    const navigation = useNavigation();
  useEffect(() => {
    navigation.setOptions({
      title: ' Recipe',
      headerStyle: {
        backgroundColor: '#f97316',
      },
      headerTintColor: '#fff',
      headerTitleStyle: {
        fontSize: 24,
        fontWeight: 'bold',
      },
    });
  }, [navigation]);
  useEffect(() => {
    async function loadRecipe() {
      try {
        const fileUri = FileSystem.documentDirectory + id + '.json';
        const fileContents = await FileSystem.readAsStringAsync(fileUri);
        const data = JSON.parse(fileContents);
        setRecipe(data);
      } catch (error) {
        console.error('Error loading recipe:', error);
        setRecipe(null);
      } finally {
        setLoading(false);
      }
    }

    loadRecipe();
  }, [id]);

  if (loading) {
    return <Text style={styles.loading}>Loading recipe...</Text>;
  }

  if (!recipe) {
    return <Text style={styles.error}>Recipe not found.</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {recipe.image ? (
        <Image source={{ uri: recipe.image }} style={styles.image} />
      ) : null}
      <Text style={styles.title}>{recipe.title}</Text>
      <Text style={styles.description}>{recipe.description}</Text>

      <View style={styles.infoRow}>
        <Text style={styles.infoItem}>Serves: {recipe.serves || '?'}</Text>
        <Text style={styles.infoItem}>Cook Time: {recipe.cookTime || '?'} mins</Text>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {recipe.ingredients?.map((ing, i) => (
        <Text key={i} style={styles.listItem}>• {ing}</Text>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      {recipe.steps?.map((step, i) => (
        <View key={i} style={styles.stepContainer}>
          <Text style={styles.stepNumber}>{i + 1}</Text>
          <Text style={styles.stepText}>{typeof step === 'string' ? step : step.text}</Text>
          {step.image ? (
            <Image source={{ uri: step.image }} style={styles.stepImage} />
          ) : null}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
  loading: { marginTop: 40, textAlign: 'center' },
  error: { marginTop: 40, textAlign: 'center', color: 'red' },
  image: { width: '100%', height: 200, borderRadius: 12, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#f97316', marginBottom: 8 },
  description: { fontSize: 16, color: '#444', marginBottom: 12 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  infoItem: { fontSize: 14, fontWeight: 'bold', color: '#666' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#f97316', marginVertical: 8 },
  listItem: { fontSize: 16, marginLeft: 8, marginBottom: 4 },
  stepContainer: { marginBottom: 16 },
  stepNumber: {
    backgroundColor: '#f97316',
    color: '#fff',
    borderRadius: 16,
    width: 32,
    height: 32,
    textAlign: 'center',
    lineHeight: 32,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  stepText: { fontSize: 16, color: '#333' },
  stepImage: { width: '100%', height: 180, borderRadius: 8, marginTop: 8 },
});
