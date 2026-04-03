import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from 'expo-router';

const ChickenMomo = () => {
  const chickenMomoRecipe = {
    image: require('../assets/ChickenMomo.png'), // Replace with actual momo image
    title: 'Chicken Momo',
    description:
      'Chicken momo is a popular Nepali dumpling filled with flavorful minced chicken, spices, and herbs, then steamed to perfection. Served with a spicy dipping sauce, it’s a favorite street food and comfort dish in many South Asian cultures.',
    serves: 3,
    cookTime: 45,
    ingredients: [
      '2 cups all-purpose flour',
      '1/2 cup water (as needed)',
      '250g minced chicken',
      '1 small onion, finely chopped',
      '2 tbsp spring onion, chopped',
      '1 tbsp garlic paste',
      '1 tbsp ginger paste',
      '1/2 tsp turmeric powder',
      '1 tsp momo masala (optional)',
      'Salt and pepper to taste',
      '1 tbsp oil',
    ],
    steps: [
      { text: 'Mix flour and water to form a smooth dough. Cover and let it rest.' },
      { text: 'In a bowl, combine minced chicken, onion, spring onion, garlic, ginger, turmeric, momo masala, salt, pepper, and oil.' },
      { text: 'Divide the dough into small balls and roll each into a thin circle.' },
      { text: 'Place a spoonful of filling in the center and fold to seal the edges (use any pleat style).' },
      { text: 'Steam the momos in a steamer for 12–15 minutes until fully cooked.' },
      { text: 'Serve hot with tomato achar (dipping sauce).' },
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
      {chickenMomoRecipe.image && (
        <Image source={chickenMomoRecipe.image} style={styles.image} />
      )}
      <Text style={styles.title}>{chickenMomoRecipe.title}</Text>
      <Text style={styles.description}>{chickenMomoRecipe.description}</Text>

      <View style={styles.infoRow}>
        <Text style={styles.infoItem}>Serves: {chickenMomoRecipe.serves}</Text>
        <Text style={styles.infoItem}>Cook Time: {chickenMomoRecipe.cookTime} mins</Text>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {chickenMomoRecipe.ingredients.map((ing, i) => (
        <Text key={i} style={styles.listItem}>• {ing}</Text>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      {chickenMomoRecipe.steps.map((step, i) => (
        <View key={i} style={styles.stepContainer}>
          <Text style={styles.stepNumber}>{i + 1}</Text>
          <Text style={styles.stepText}>{step.text}</Text>
        </View>
      ))}
      <View style={{ marginBottom: 60 }}></View>
    </ScrollView>
  );
};

export default ChickenMomo;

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
