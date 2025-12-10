import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { FontType } from '../Components/Constants/fontSize';
import { NumericKeypad } from '../Components/NumericKeypad';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../Navigation/navigation';

type OTPScreenRouteProp = RouteProp<RootStackParamList, 'OTPScreen'>;
type OTPScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'OTPScreen'
>;

export function OTPScreen() {
  const navigation = useNavigation<OTPScreenNavigationProp>();
  const route = useRoute<OTPScreenRouteProp>();
  const phoneNumber = route.params?.phoneNumber || '+1-404-889-1058';
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleKeyPress = (value: string) => {
    const emptyIndex = otp.findIndex((digit) => digit === '');
    if (emptyIndex !== -1) {
      const newOtp = [...otp];
      newOtp[emptyIndex] = value;
      setOtp(newOtp);

      // Move to next input
      if (emptyIndex < 5) {
        inputRefs.current[emptyIndex + 1]?.focus();
      }
    }
  };

  const handleBackspace = () => {
    const lastFilledIndex = otp.findLastIndex((digit) => digit !== '');
    if (lastFilledIndex !== -1) {
      const newOtp = [...otp];
      newOtp[lastFilledIndex] = '';
      setOtp(newOtp);
      inputRefs.current[lastFilledIndex]?.focus();
    }
  };

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Handle paste
      const digits = value.replace(/\D/g, '').slice(0, 6);
      const newOtp = [...otp];
      digits.split('').forEach((digit, i) => {
        if (index + i < 6) {
          newOtp[index + i] = digit;
        }
      });
      setOtp(newOtp);
      const nextIndex = Math.min(index + digits.length, 5);
      inputRefs.current[nextIndex]?.focus();
    } else if (value.length === 1) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    } else {
      const newOtp = [...otp];
      newOtp[index] = '';
      setOtp(newOtp);
    }
  };

  const handleResend = () => {
    // Handle resend code logic
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const isComplete = otp.every((digit) => digit !== '');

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
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backArrow}>←</Text>
            </TouchableOpacity>

            <View style={styles.header}>
              <Text style={styles.instructionText}>
                Enter the 6-digit code sent to your phone number {phoneNumber}
              </Text>
            </View>

            <View style={styles.otpContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref) => (inputRefs.current[index] = ref)}
                  style={[
                    styles.otpInput,
                    digit !== '' && styles.otpInputFilled,
                  ]}
                  value={digit}
                  onChangeText={(value) => handleInputChange(index, value)}
                  keyboardType="number-pad"
                  maxLength={1}
                  selectTextOnFocus
                />
              ))}
            </View>

            <Text style={styles.messageText}>
              Full code is need to activate
            </Text>

            <TouchableOpacity style={styles.resendContainer} onPress={handleResend}>
              <Text style={styles.resendText}>
                Didn't receive code? <Text style={styles.resendLink}>Resend</Text>
              </Text>
            </TouchableOpacity>

            <Text style={styles.legalText}>
              By providing your phone number, you agree Sidenote may send you
              texts with notifications and security codes
            </Text>
          </View>
        </ScrollView>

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
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 20,
  },
  backButton: {
    marginBottom: 24,
    width: 40,
  },
  backArrow: {
    color: '#FFFFFF',
    fontSize: FontType.xlarge,
    fontWeight: '600',
  },
  header: {
    marginBottom: 32,
  },
  instructionText: {
    fontSize: FontType.regular,
    color: '#FFFFFF',
    lineHeight: 24,
    textAlign: 'center',
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    textAlign: 'center',
    fontSize: FontType.xlarge,
    color: '#FFFFFF',
    fontWeight: '600',
  },
  otpInputFilled: {
    borderColor: '#B4FFC0',
    backgroundColor: 'rgba(180, 255, 192, 0.15)',
  },
  messageText: {
    fontSize: FontType.small,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 24,
    opacity: 0.9,
  },
  resendContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  resendText: {
    fontSize: FontType.regular,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  resendLink: {
    color: '#B4FFC0',
    fontWeight: '600',
  },
  legalText: {
    color: '#FFFFFF',
    fontSize: FontType.verysmall,
    textAlign: 'center',
    paddingHorizontal: 16,
    lineHeight: 18,
    opacity: 0.8,
    marginBottom: 20,
  },
  keypadContainer: {
    justifyContent: 'flex-end',
    paddingBottom: 20,
  },
});

