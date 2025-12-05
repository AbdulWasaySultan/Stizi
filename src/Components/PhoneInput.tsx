import React from 'react';
import { View, TextInput, Text, StyleSheet, ViewStyle, TextInputProps } from 'react-native';
import { FontType } from './Constants/fontSize';

interface PhoneInputProps extends TextInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  style?: ViewStyle;
}

export const PhoneInput: React.FC<PhoneInputProps> = ({
  value,
  onChangeText,
  placeholder = 'Phone number',
  style,
  ...props
}) => {
  const formatPhoneNumber = (text: string) => {
    // Remove all non-digits
    const cleaned = text.replace(/\D/g, '');
    
    // Format as XXX-XXX-XXXX
    if (cleaned.length <= 3) {
      return cleaned;
    } else if (cleaned.length <= 6) {
      return `${cleaned.slice(0, 3)}-${cleaned.slice(3)}`;
    } else {
      return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6, 10)}`;
    }
  };

  const handleChangeText = (text: string) => {
    const formatted = formatPhoneNumber(text);
    onChangeText(formatted);
  };

  return (
    <View style={[styles.container, style]}>
      <View style={styles.prefixContainer}>
        <Text style={styles.prefix}>+1</Text>
      </View>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={handleChangeText}
        placeholder={placeholder}
        placeholderTextColor="rgba(255, 255, 255, 0.5)"
        keyboardType="phone-pad"
        maxLength={14} // XXX-XXX-XXXX format
        {...props}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'rgba(180, 255, 192, 0.15)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(180, 255, 192, 0.3)',
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: 'center',
    marginVertical: 8,
  },
  prefixContainer: {
    marginRight: 12,
  },
  prefix: {
    color: '#FFFFFF',
    fontSize: FontType.regular,
    fontWeight: '500',
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: FontType.regular,
    padding: 0,
  },
});

