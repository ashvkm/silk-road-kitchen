import { StyleSheet } from 'react-native';
import { colors } from './theme';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.text,
  },
  card: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 12,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
    padding: 14,
    minHeight: 56,
    borderRadius: 10,
    fontSize: 16,
    color: colors.text,
  },
  option: {
    padding: 14,
    minHeight: 56,
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  active: {
    backgroundColor: colors.primary,
  },
  activeText: {
    color: colors.white,
  },
  message: {
    fontSize: 18,
    color: colors.primary,
  },
});
