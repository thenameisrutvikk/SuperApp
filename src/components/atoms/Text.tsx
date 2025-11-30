import React from 'react';
import { Text as RNText, StyleSheet } from 'react-native';

type Props = {
  children: React.ReactNode;
  style?: any;
  bold?: boolean;
  size?: number;
  color?: string;
};

export default function Text({
  children,
  style,
  bold = false,
  size = 16,
  color = '#000',
}: Props) {
  return (
    <RNText
      style={[
        styles.text,
        { fontWeight: bold ? '600' : '400', fontSize: size, color },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: 'System',
  },
});
