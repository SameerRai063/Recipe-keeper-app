import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from 'expo-router';

const Burger = () => {
  const burgerRecipe = {
    image: require('../assets/Burger.png'), // Replace with actual burger image
    title: 'Burger',
    description:
      'A juicy and flavorful burger made with a seasoned beef patty, fresh vegetables, and creamy sauces. Perfect for a satisfying lunch or dinner, this classic favorite never goes out of style.',
    serves: 1,
    cookTime: 20,
    ingredients: [
      '1 burger bun (toasted)',
      '1 beef patty (or plant-based patty)',
      '1 slice cheddar cheese',
      '2 slices tomato',
      'Lettuce leaves',
      '1 tbsp mayonnaise',
      '1 tsp ketchup',
      'Salt and pepper to taste',
    ],
    steps: [
      {
        text: 'Season the beef patty with salt and pepper.',
      },
      {
        text: 'Grill or pan-fry the patty over medium heat until fully cooked.',
      },
      {
        text: 'Toast the burger bun on a pan or toaster.',
      },
      {
        text: 'Spread mayonnaise and ketchup on the bun.',
      },
      {
        text: 'Layer lettuce, tomato, cheese, and the cooked patty inside the bun.',
      },
      {
        text: 'Serve hot with fries or your favorite sides!',
      },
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
      {burgerRecipe.image && (
        <Image source={burgerRecipe.image} style={styles.image} />
      )}
      <Text style={styles.title}>{burgerRecipe.title}</Text>
      <Text style={styles.description}>{burgerRecipe.description}</Text>

      <View style={styles.infoRow}>
        <Text style={styles.infoItem}>Serves: {burgerRecipe.serves}</Text>
        <Text style={styles.infoItem}>Cook Time: {burgerRecipe.cookTime} mins</Text>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {burgerRecipe.ingredients.map((ing, i) => (
        <Text key={i} style={styles.listItem}>• {ing}</Text>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      {burgerRecipe.steps.map((step, i) => (
        <View key={i} style={styles.stepContainer}>
          <Text style={styles.stepNumber}>{i + 1}</Text>
          <Text style={styles.stepText}>{step.text}</Text>
        </View>
      ))}
      <View style={{ marginBottom: 60 }}></View>
    </ScrollView>
  );
};

export default Burger;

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
