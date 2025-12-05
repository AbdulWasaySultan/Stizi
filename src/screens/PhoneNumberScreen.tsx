import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { FontType } from '../Components/Constants/fontSize';
import { PhoneInput } from '../Components/PhoneInput';
import { NumericKeypad } from '../Components/NumericKeypad';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Navigation/navigation';

type PhoneNumberScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'PhoneNumberScreen'
>;

export function PhoneNumberScreen() {
  const navigation = useNavigation<PhoneNumberScreenNavigationProp>();
  const [phoneNumber, setPhoneNumber] = useState('');

  useEffect(() => {
    const cleaned = phoneNumber.replace(/\D/g, '');
    if (cleaned.length === 10) {
      // Auto-navigate when phone number is complete
      // Format: +1-XXX-XXX-XXXX
      const formatted = `+1-${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
      setTimeout(() => {
        navigation.navigate('PhoneNumberConfirmScreen', {
          phoneNumber: formatted,
        });
      }, 300);
    }
  }, [phoneNumber, navigation]);

  const handleKeyPress = (value: string) => {
    const current = phoneNumber.replace(/\D/g, '');
    if (current.length < 10) {
      const newValue = current + value;
      if (newValue.length <= 3) {
        setPhoneNumber(newValue);
      } else if (newValue.length <= 6) {
        setPhoneNumber(`${newValue.slice(0, 3)}-${newValue.slice(3)}`);
      } else {
        setPhoneNumber(
          `${newValue.slice(0, 3)}-${newValue.slice(3, 6)}-${newValue.slice(6, 10)}`
        );
      }
    }
  };

  const handleBackspace = () => {
    const cleaned = phoneNumber.replace(/\D/g, '');
    if (cleaned.length > 0) {
      const newCleaned = cleaned.slice(0, -1);
      if (newCleaned.length <= 3) {
        setPhoneNumber(newCleaned);
      } else if (newCleaned.length <= 6) {
        setPhoneNumber(`${newCleaned.slice(0, 3)}-${newCleaned.slice(3)}`);
      } else {
        setPhoneNumber(
          `${newCleaned.slice(0, 3)}-${newCleaned.slice(3, 6)}-${newCleaned.slice(6)}`
        );
      }
    }
  };


  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.logo}>Stizi</Text>
            <Text style={styles.welcomeText}>Welcome back</Text>
          </View>

          <View style={styles.inputContainer}>
            <PhoneInput
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="Phone number"
              editable={false}
            />
            <TouchableOpacity
              style={styles.emailLink}
              onPress={() => {
                // Navigate to email login if needed
              }}
            >
              <Text style={styles.emailLinkText}>Sign in with email</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.keypadContainer}>
          <NumericKeypad onPress={handleKeyPress} onBackspace={handleBackspace} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#340472',
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: FontType.xtraLarge,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 16,
    letterSpacing: 1,
  },
  welcomeText: {
    fontSize: FontType.large,
    color: '#FFFFFF',
    fontWeight: '400',
  },
  inputContainer: {
    width: '100%',
  },
  emailLink: {
    marginTop: 16,
    alignItems: 'center',
  },
  emailLinkText: {
    color: '#B4FFC0',
    fontSize: FontType.regular,
    fontWeight: '500',
  },
  keypadContainer: {
    justifyContent: 'flex-end',
    paddingBottom: 20,
  },
});

