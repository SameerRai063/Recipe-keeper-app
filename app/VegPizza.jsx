import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from 'expo-router';

const VegPizza = () => {
  const vegPizzaRecipe = {
    image: require('../assets/VegPizza.png'), // Replace with actual image
    title: 'Veg Pizza',
    description:
      'Veg pizza is a delicious baked dish made with a crispy crust, tangy tomato sauce, melty cheese, and loaded with fresh vegetables. Perfect for pizza lovers who enjoy a colorful and tasty vegetarian twist!',
    serves: 2,
    cookTime: 25,
    ingredients: [
      '1 pizza base (store-bought or homemade)',
      '1/2 cup pizza sauce',
      '1 cup grated mozzarella cheese',
      '1/4 cup chopped onions',
      '1/4 cup chopped capsicum',
      '1/4 cup sliced tomatoes',
      '1/4 cup sweet corn',
      '1/4 cup black olives (optional)',
      '1 tsp chili flakes',
      '1 tsp oregano or Italian seasoning',
    ],
    steps: [
      { text: 'Preheat the oven to 200°C (392°F).' },
      { text: 'Spread pizza sauce evenly over the base.' },
      { text: 'Sprinkle grated cheese generously on top of the sauce.' },
      { text: 'Add chopped vegetables (onions, capsicum, tomato, corn, olives).' },
      { text: 'Sprinkle chili flakes and oregano.' },
      { text: 'Bake in the oven for 12–15 minutes or until the cheese melts and edges are golden.' },
      { text: 'Slice and serve hot!' },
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
      {vegPizzaRecipe.image && (
        <Image source={vegPizzaRecipe.image} style={styles.image} />
      )}
      <Text style={styles.title}>{vegPizzaRecipe.title}</Text>
      <Text style={styles.description}>{vegPizzaRecipe.description}</Text>

      <View style={styles.infoRow}>
        <Text style={styles.infoItem}>Serves: {vegPizzaRecipe.serves}</Text>
        <Text style={styles.infoItem}>Cook Time: {vegPizzaRecipe.cookTime} mins</Text>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {vegPizzaRecipe.ingredients.map((ing, i) => (
        <Text key={i} style={styles.listItem}>• {ing}</Text>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      {vegPizzaRecipe.steps.map((step, i) => (
        <View key={i} style={styles.stepContainer}>
          <Text style={styles.stepNumber}>{i + 1}</Text>
          <Text style={styles.stepText}>{step.text}</Text>
        </View>
      ))}
      <View style={{ marginBottom: 60 }}></View>
    </ScrollView>
  );
};

export default VegPizza;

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
