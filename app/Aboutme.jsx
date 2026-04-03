import { StyleSheet, Text, View, TouchableOpacity, Linking, Image } from 'react-native';
import React, { useEffect } from 'react';
import { useNavigation } from 'expo-router';

const Aboutme = () => {
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      title: 'About me',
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

  const openLink = (url) => {
    Linking.openURL(url).catch((err) =>
      console.error("Failed to open URL:", err)
    );
  };

   return (
    <View style={styles.container}>
      <Image
        source={require('../assets/Me.png')}
        style={styles.profilePhoto}
      />

      <Text style={styles.intro}>
        Hi, I'm Samir, a computer science student with a strong passion for technology. I love exploring new ideas and continuously learning new skills to grow both personally and professionally. Tech drives my curiosity, and I'm excited to keep pushing my boundaries every day. Reach me on Instagram or Facebook to connect!
      </Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.instagram]}
          onPress={() => openLink('https://www.instagram.com/your_instagram')}
        >
          <Text style={styles.buttonText}>Instagram</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.facebook]}
          onPress={() => openLink('https://www.facebook.com/samir.rai.445169')}
        >
          <Text style={styles.buttonText}>Facebook</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Aboutme;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,       // space from top of screen
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    justifyContent: 'flex-start',  // aligns items at top
    alignItems: 'center',
  },
  profilePhoto: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#f97316',
  },
  intro: {
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 20,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 30,
    marginHorizontal: 10,
  },
  instagram: {
    backgroundColor: '#E1306C',
  },
  facebook: {
    backgroundColor: '#1877F2',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
