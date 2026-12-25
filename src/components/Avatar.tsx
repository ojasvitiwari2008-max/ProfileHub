import { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../theme';
import { getInitials } from '../types/profile';

import defaultAvatar from '../../assets/maya_lin_avatar.jpg';

const DEFAULT_AVATAR = defaultAvatar;

interface AvatarProps {
  customUri: string | null;
  name: string;
  size?: number;
  borderVariant?: 'soft' | 'primary';
}

export function Avatar({
  customUri,
  name,
  size = 56,
  borderVariant = 'soft',
}: AvatarProps) {
  const { colors } = useTheme();
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [customUri]);

  const borderColor = borderVariant === 'primary' ? colors.primary : colors.primarySoft;
  const source = customUri && !imageError ? { uri: customUri } : DEFAULT_AVATAR;

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`${name || 'Student'} avatar`}
      style={[
        styles.wrapper,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          borderColor,
          backgroundColor: colors.surfaceContainer,
        },
      ]}
    >
      {!imageError || !customUri ? (
        <Image
          source={source}
          style={[styles.image, { width: size - 4, height: size - 4, borderRadius: (size - 4) / 2 }]}
          resizeMode="cover"
          onError={() => {
            if (customUri) {
              setImageError(true);
            }
          }}
        />
      ) : (
        <Text
          style={[
            styles.initials,
            {
              color: colors.onPrimarySoft,
              fontSize: Math.round(size * 0.34),
            },
          ]}
        >
          {getInitials(name)}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderWidth: 2,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    resizeMode: 'cover',
  },
  initials: {
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
