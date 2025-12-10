import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { FontSize, FontType } from '../../Components/Constants/fontSize';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../Navigation/navigation';

// Define the type for the navigation prop
type SplashScreenNavigationProp = NativeStackScreenProps<RootStackParamList, 'SplashScreen'>;

interface SplashScreenProps {
  navigation: SplashScreenNavigationProp['navigation'];
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {

  useEffect(() => {
    // Set a timeout to navigate after 3 seconds
    const timer = setTimeout(() => {
      // Navigate to the next screen (e.g., Login or Home screen)
      navigation.replace('Login'); // Replace with the correct screen name
    }, 1500); // 3000ms = 3 seconds

    // Cleanup the timeout if the component unmounts before 3 seconds
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Stizi!</Text>
      </View>
      <View style={styles.bottomContainer}>
        <Text style={styles.text}>A <Text style={styles.boldText}>Marsh Tech</Text> Product</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#340472',
  },
  titleContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: FontType.titleBold4,
    textAlign: 'center',
    fontWeight: '800',
    color: '#B4FFC0',
  },
  bottomContainer: {
    position: 'absolute',
    bottom: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  text: {
    fontSize: FontType.medium,
    textAlign: 'center',
    color: '#FFFFFF',
  },
  boldText: {
    fontSize: FontType.medium,
    textAlign: 'center',
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default SplashScreen;
