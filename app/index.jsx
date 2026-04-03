import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { Link } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react'
import { useNavigation } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
        const navigation = useNavigation()

  useEffect(() => {
    navigation.setOptions({ headerShown: false })
  }, [])
  return (
   <SafeAreaView style={styles.container}>
  {/* Top Bar */}
  <View style={styles.topBar}>
    <Image source={require('../assets/Logo.png')} style={styles.logo} />
    <Text style={styles.title}>My Recipe Book</Text>
  </View>

  {/* Scrollable Body */}
  <ScrollView contentContainerStyle={styles.body}>
<Link href="/ChickenMomo" asChild>
  <TouchableOpacity style={styles.card}   resizeMode="cover">
    <Image source={require('../assets/ChickenMomo.png')} style={styles.cardLogo} />
    <View style={styles.textContainer}>
      <Text style={styles.cardTitle}>Chicken MoMo</Text>
      <Text style={styles.cardDescription}>
       Chicken momo is a flavorful Nepali dumpling filled with spiced minced chicken, wrapped in a thin dough. Steamed to perfection, it’s often served with a tangy chili sauce for a delicious bite.
      </Text>
    </View>
  </TouchableOpacity>
</Link>
<Link href="/Burger" asChild>
  <TouchableOpacity style={styles.card}   resizeMode="cover">
    <Image source={require('../assets/Burger.png')} style={styles.cardLogo} />
    <View style={styles.textContainer}>
      <Text style={styles.cardTitle}>Burger</Text>
      <Text style={styles.cardDescription}>
       A delicious classic loaded with savory meat, melted cheese, and crisp veggies.
      </Text>
    </View>
  </TouchableOpacity>
</Link>
<Link href="/Milktea" asChild>
  <TouchableOpacity style={styles.card}   resizeMode="cover">
    <Image source={require('../assets/Milktea.png')} style={styles.cardLogo} />
    <View style={styles.textContainer}>
      <Text style={styles.cardTitle}>Milk Tea</Text>
      <Text style={styles.cardDescription}>
       A perfect fusion of bold tea flavors and smooth, silky milk — a timeless favorite.
      </Text>
    </View>
  </TouchableOpacity>
</Link>
<Link href="/VegPizza" asChild>
  <TouchableOpacity style={styles.card}   resizeMode="cover">
    <Image source={require('../assets/VegPizza.png')} style={styles.cardLogo} />
    <View style={styles.textContainer}>
      <Text style={styles.cardTitle}>Veg Pizza</Text>
      <Text style={styles.cardDescription}>
  Pizza is a popular Italian dish featuring a crispy, thin or thick crust topped with tomato sauce, cheese, and various toppings. Baked until golden and bubbly, it’s a perfect meal for any occasion.
      </Text>
    </View>
  </TouchableOpacity>
</Link>
<Link href="/HotDog" asChild>
  <TouchableOpacity style={styles.card}   resizeMode="cover">
    <Image source={require('../assets/HotDog.png')} style={styles.cardLogo} />
    <View style={styles.textContainer}>
      <Text style={styles.cardTitle}>Hot Dog</Text>
      <Text style={styles.cardDescription}>
 A hot dog is a classic American street food consisting of a grilled sausage served in a soft bun. It’s often topped with mustard, ketchup, onions, and relish for a tasty, handheld meal.
      </Text>
    </View>
  </TouchableOpacity>
</Link>
<Link href="/SushiRolls" asChild>
  <TouchableOpacity style={styles.card}   resizeMode="cover">
    <Image source={require('../assets/SushiRolls.png')} style={styles.cardLogo} />
    <View style={styles.textContainer}>
      <Text style={styles.cardTitle}>Sushi Rolls</Text>
      <Text style={styles.cardDescription}>
Sushi rolls are Japanese delicacies made by wrapping vinegared rice and fresh ingredients like fish and vegetables in seaweed sheets. They offer a perfect balance of flavors, textures, and visual appeal in every bite.
      </Text>
    </View>
  </TouchableOpacity>
</Link>
<Link href="/ButterChicken" asChild>
  <TouchableOpacity style={styles.card}   resizeMode="cover">
    <Image source={require('../assets/ButterChicken.png')} style={styles.cardLogo} />
    <View style={styles.textContainer}>
      <Text style={styles.cardTitle}>Butter Chicken</Text>
      <Text style={styles.cardDescription}>
Butter chicken is a rich and creamy North Indian curry made with tender chicken cooked in a spiced tomato and butter sauce. It’s loved for its smooth texture and mildly spiced, buttery flavor.
      </Text>
    </View>
  </TouchableOpacity>
</Link>
  </ScrollView>

  {/* Add New Recipe Button */}
  <Link href="/Add" asChild>
  <TouchableOpacity
    style={styles.addButton}
  >
    <Text style={styles.addButtonText}>+ Add a New Recipe</Text>
  </TouchableOpacity>
</Link>
  {/* Footer Bar */}
  <View style={styles.footer}>
    <Link href="/" asChild>
      <TouchableOpacity style={styles.footerButton} >
        <Ionicons name="home-outline" size={24} color="white" />
        <Text style={styles.footerText}>Home</Text>
      </TouchableOpacity>
    </Link>
    <Link href="/Myrecipes" asChild>
      <TouchableOpacity style={styles.footerButton}>
        <Ionicons name="book-outline" size={24} color="white" />
        <Text style={styles.footerText}>My recipes</Text>
      </TouchableOpacity>
    </Link>
    <Link href="/settings" asChild>
      <TouchableOpacity style={styles.footerButton}>
        <Ionicons name="settings-outline" size={24} color="white" />
        <Text style={styles.footerText}>Settings</Text>
      </TouchableOpacity>
    </Link>
  </View>
</SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },

topBar: {
  flexDirection: 'row',
  alignItems: 'center',
  padding: 16,
  backgroundColor: '#f97316', // bright orange

  elevation: 5,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 4,
},

logo: {
  width: 50,
  height: 50,
  borderRadius: 25, // circular logo
  backgroundColor: '#fff',
  padding: 5,
  marginRight: 14,
},

title: {
  fontSize: 26,
  fontWeight: '900',
  color: '#fff',
  fontStyle: 'italic',
  letterSpacing: 1,
  textShadowColor: 'rgba(0, 0, 0, 0.2)',
  textShadowOffset: { width: 1, height: 1 },
  textShadowRadius: 2,
},

  body: {
    padding: 16,
    paddingBottom: 100, // extra space for footer
  },
 card: {
  flexDirection: 'row',
  backgroundColor: '#fef3c7',
  borderRadius: 12,
  padding: 16,
  alignItems: 'center',
  marginBottom: 20,
  elevation: 2,
},

textContainer: {
  flex: 1,
},
cardLogo: {
  width: 80,       // Bigger icon
  height: 80,
  marginRight: 16,
  
},
cardTitle: {
  fontSize: 18,
  fontWeight: 'bold',
  marginBottom: 4,
},
cardDescription: {
  fontSize: 14,
  color: '#444',
},

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#f97316',
    paddingVertical: 12,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom:47,
  },
  footerButton: {
    alignItems: 'center',
  },
  footerText: {
    color: 'white',
    fontSize: 14,
    marginTop: 4,
  },
  addButton: {
  backgroundColor: '#f97316', // same orange as header/footer
  paddingVertical: 14,
  marginHorizontal: 16,
  borderRadius: 10,
  alignItems: 'center',
  marginBottom: 60, // space above footer
  position: 'absolute',
  bottom: 70,  // a bit above footer which has paddingBottom: 47
  left: 16,
  right: 16,
  elevation: 4,
  shadowColor: '#000',
  shadowOpacity: 0.3,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 4,
},

addButtonText: {
  color: 'white',
  fontSize: 16,
  fontWeight: 'bold',
},

});
