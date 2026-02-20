import React from 'react';
import { TextInput, StyleSheet, TextInputProps, View } from 'react-native';

interface Props extends TextInputProps {
  containerStyle?: any;
}

export default function TextInputField({ containerStyle, ...props }: Props) {
  return (
    <View style={[styles.container, containerStyle]}>
      <TextInput 
        style={styles.input} 
        placeholderTextColor="#A0A0A0"
        {...props} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 4, // Minimal border
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#000000',
  },
});
