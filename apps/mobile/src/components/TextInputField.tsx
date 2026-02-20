import React from 'react';
import { TextInput, StyleSheet, TextInputProps, View } from 'react-native';
import { Theme } from '../theme';

interface Props extends TextInputProps {
  containerStyle?: any;
}

export default function TextInputField({ containerStyle, ...props }: Props) {
  return (
    <View style={[styles.container, containerStyle]}>
      <TextInput
        style={styles.input}
        placeholderTextColor={Theme.colors.placeholder}
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: Theme.spacing.md,
  },
  input: {
    backgroundColor: Theme.colors.surface,
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 14,
    color: Theme.colors.textDark,
    letterSpacing: 1,
  },
});
