import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

type Props = {
  name: string;
  size?: number;
  color?: string;
  onPress?: () => void;
  style?: any;
};

export default function IconButton({
  name,
  size = 24,
  color = '#000',
  onPress,
  style,
}: Props) {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, style]}>
      <Icon name={name} size={size} color={color} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
