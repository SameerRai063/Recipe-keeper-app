import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from 'expo-router';

const ChickenHotDog = () => {
  const hotDogRecipe = {
    image: require('../assets/HotDog.png'), // Replace with actual hotdog image
    title: 'Chicken Hot Dog',
    description:
      'The chicken hot dog is a delicious street-style snack made with juicy chicken sausage, soft bun, veggies, and sauces. Perfect for a quick meal, it’s loved by all age groups.',
    serves: 1,
    cookTime: 15,
    ingredients: [
      '1 hot dog bun',
      '1 chicken sausage',
      '1 tbsp mayonnaise',
      '1 tsp mustard sauce',
      '1 tbsp ketchup',
      '2 tbsp chopped onions',
      '2 tbsp grated carrots (optional)',
      '1 tbsp chopped lettuce or cabbage',
      'Butter for toasting',
    ],
    steps: [
      { text: 'Boil or grill the chicken sausage until cooked through.' },
      { text: 'Slice the bun in half and lightly toast it with butter on a pan.' },
      { text: 'Spread mayonnaise, ketchup, and mustard sauce on the inside of the bun.' },
      { text: 'Place the cooked sausage inside the bun.' },
      { text: 'Top with chopped onions, grated carrots, and lettuce or cabbage.' },
      { text: 'Serve immediately with chips or fries on the side!' },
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
      {hotDogRecipe.image && (
        <Image source={hotDogRecipe.image} style={styles.image} />
      )}
      <Text style={styles.title}>{hotDogRecipe.title}</Text>
      <Text style={styles.description}>{hotDogRecipe.description}</Text>

      <View style={styles.infoRow}>
        <Text style={styles.infoItem}>Serves: {hotDogRecipe.serves}</Text>
        <Text style={styles.infoItem}>Cook Time: {hotDogRecipe.cookTime} mins</Text>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {hotDogRecipe.ingredients.map((ing, i) => (
        <Text key={i} style={styles.listItem}>• {ing}</Text>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      {hotDogRecipe.steps.map((step, i) => (
        <View key={i} style={styles.stepContainer}>
          <Text style={styles.stepNumber}>{i + 1}</Text>
          <Text style={styles.stepText}>{step.text}</Text>
        </View>
      ))}
      <View style={{ marginBottom: 60 }}></View>
    </ScrollView>
  );
};

export default ChickenHotDog;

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
