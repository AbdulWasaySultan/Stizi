import { NativeStackScreenProps } from '@react-navigation/native-stack';

// Define the RootStackParamList type for the navigation stack
export type RootStackParamList = {
  SplashScreen: undefined;
  Login: undefined;
  Register: undefined;
  PhoneNumberScreen: undefined;
  PhoneNumberConfirmScreen: { phoneNumber: string };
  OTPScreen: { phoneNumber: string };
};

export type LoginScreenProps = NativeStackScreenProps<RootStackParamList, 'Login'>;
