import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from 'expo-router';

const SushiRolls = () => {
  const sushiRecipe = {
    image: require('../assets/SushiRolls.png'), // Replace with your actual sushi image
    title: 'Sushi Rolls',
    description:
      'Sushi rolls are a Japanese delicacy made with vinegared rice, fresh vegetables, seafood or tofu, and wrapped in seaweed (nori). These bite-sized rolls are elegant, healthy, and full of flavor.',
    serves: 2,
    cookTime: 40,
    ingredients: [
      '1 cup sushi rice',
      '2 tbsp rice vinegar',
      '1 tbsp sugar',
      '1/2 tsp salt',
      '2 sheets nori (seaweed)',
      '1/2 cucumber (sliced into thin strips)',
      '1/2 avocado (sliced)',
      '4 strips cooked crab sticks or tofu',
      'Soy sauce (for dipping)',
      'Pickled ginger and wasabi (optional)',
    ],
    steps: [
      { text: 'Cook sushi rice and let it cool slightly. Mix with rice vinegar, sugar, and salt.' },
      { text: 'Place a nori sheet on a bamboo sushi mat, shiny side down.' },
      { text: 'Spread a thin layer of rice over the nori, leaving 1 inch at the top edge.' },
      { text: 'Arrange fillings (cucumber, avocado, crab/tofu) horizontally near the bottom.' },
      { text: 'Use the mat to tightly roll up the sushi, sealing the edge with a little water.' },
      { text: 'Slice into bite-sized pieces with a sharp, wet knife.' },
      { text: 'Serve with soy sauce, pickled ginger, and wasabi.' },
    ],
  };

  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      title: 'Recipe',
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

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {sushiRecipe.image && (
        <Image source={sushiRecipe.image} style={styles.image} />
      )}
      <Text style={styles.title}>{sushiRecipe.title}</Text>
      <Text style={styles.description}>{sushiRecipe.description}</Text>

      <View style={styles.infoRow}>
        <Text style={styles.infoItem}>Serves: {sushiRecipe.serves}</Text>
        <Text style={styles.infoItem}>Cook Time: {sushiRecipe.cookTime} mins</Text>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {sushiRecipe.ingredients.map((ing, i) => (
        <Text key={i} style={styles.listItem}>• {ing}</Text>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      {sushiRecipe.steps.map((step, i) => (
        <View key={i} style={styles.stepContainer}>
          <Text style={styles.stepNumber}>{i + 1}</Text>
          <Text style={styles.stepText}>{step.text}</Text>
        </View>
      ))}
      <View style={{ marginBottom: 60 }}></View>
    </ScrollView>
  );
};

export default SushiRolls;

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff' },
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
});
