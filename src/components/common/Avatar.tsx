import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Colors } from '../../constants/colors';

interface AvatarProps {
  uri: string;
  size?: number;
  /** When stacking avatars (team view), apply a negative left margin */
  overlap?: boolean;
}

/**
 * Circular avatar with border.
 * Used in shift cards, shift detail team rows, and publication author chips.
 */
const Avatar: React.FC<AvatarProps> = ({ uri, size = 28, overlap = false }) => {
  return (
    <View
      style={[
        styles.wrapper,
        { width: size, height: size, borderRadius: size / 2 },
        overlap && { marginLeft: -8 },
      ]}
    >
      <Image
        source={{ uri }}
        style={{ width: size, height: size, borderRadius: size / 2 }}
        resizeMode="cover"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 2,
    borderColor: Colors.white,
    overflow: 'hidden',
    backgroundColor: Colors.border,
  },
});

export default Avatar;
