import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { FontType } from './Constants/fontSize';

interface NumericKeypadProps {
  onPress: (value: string) => void;
  onBackspace?: () => void;
}

export const NumericKeypad: React.FC<NumericKeypadProps> = ({
  onPress,
  onBackspace,
}) => {
  const renderKey = (value: string, flex: number = 1) => (
    <TouchableOpacity
      key={value}
      style={[styles.key, { flex }]}
      onPress={() => onPress(value)}
      activeOpacity={0.7}
    >
      <Text style={styles.keyText}>{value}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {renderKey('1')}
        {renderKey('2')}
        {renderKey('3')}
      </View>
      <View style={styles.row}>
        {renderKey('4')}
        {renderKey('5')}
        {renderKey('6')}
      </View>
      <View style={styles.row}>
        {renderKey('7')}
        {renderKey('8')}
        {renderKey('9')}
      </View>
      <View style={styles.row}>
        {renderKey('0', 2)}
        <TouchableOpacity
          style={[styles.key, styles.backspaceKey]}
          onPress={onBackspace}
          activeOpacity={0.7}
        >
          <Text style={styles.keyText}>⌫</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  key: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 6,
    flex: 1,
  },
  backspaceKey: {
    flex: 1,
  },
  keyText: {
    color: '#FFFFFF',
    fontSize: FontType.xlarge,
    fontWeight: '500',
  },
});

