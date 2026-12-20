import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../constants/theme';

type Props = {
  title: string;
  onPress: () => void;
  secondary?: boolean;
};

export default function AppButton({
  title,
  onPress,
  secondary = false,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={[
        styles.button,
        secondary && styles.secondary,
      ]}
    >
      <Text style={[
        styles.text,
        secondary && styles.secondaryText,
      ]}>
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    minHeight: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  secondary: {
    backgroundColor: colors.accent,
  },
  text: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  secondaryText: {
    color: colors.primary,
  },
});
