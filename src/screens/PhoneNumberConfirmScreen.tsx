import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { FontType } from '../Components/Constants/fontSize';
import { PhoneInput } from '../Components/PhoneInput';
import { Button } from '../Components/Button';
import { NumericKeypad } from '../Components/NumericKeypad';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Navigation/navigation';

type PhoneNumberConfirmScreenRouteProp = RouteProp<
  RootStackParamList,
  'PhoneNumberConfirmScreen'
>;
type PhoneNumberConfirmScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'PhoneNumberConfirmScreen'
>;

export function PhoneNumberConfirmScreen() {
  const navigation = useNavigation<PhoneNumberConfirmScreenNavigationProp>();
  const route = useRoute<PhoneNumberConfirmScreenRouteProp>();
  const fullPhoneNumber = route.params?.phoneNumber || '+1-404-889-1058';
  // Extract phone number without +1 prefix for display in input
  const displayPhoneNumber = fullPhoneNumber.replace('+1-', '');

  const handleGetCode = () => {
    navigation.navigate('OTPScreen', { phoneNumber: fullPhoneNumber });
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <Text style={styles.logo}>stizi</Text>
              <Text style={styles.welcomeText}>Welcome back</Text>
            </View>

            <View style={styles.inputContainer}>
              <PhoneInput
                value={displayPhoneNumber}
                onChangeText={() => {}}
                placeholder="Phone number"
                editable={false}
              />
              <Button
                title="Get code"
                onPress={handleGetCode}
                style={styles.button}
              />
              <Text style={styles.legalText}>
                By providing your phone number, you agree Sidenote may send you
                texts with notifications and security codes
              </Text>
            </View>
          </View>
        </ScrollView>

        <View style={styles.keypadContainer}>
          <NumericKeypad onPress={() => {}} onBackspace={() => {}} />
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
  scrollContent: {
    flexGrow: 1,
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
  button: {
    marginTop: 24,
    width: '100%',
  },
  legalText: {
    color: '#FFFFFF',
    fontSize: FontType.verysmall,
    textAlign: 'center',
    marginTop: 24,
    paddingHorizontal: 16,
    lineHeight: 18,
    opacity: 0.8,
  },
  keypadContainer: {
    justifyContent: 'flex-end',
    paddingBottom: 20,
  },
});

