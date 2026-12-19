import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  TextInput,
  type TextInputProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors } from '../lib/theme';

export function Screen({
  children,
  back = false,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  back?: boolean;
  title?: string;
  subtitle?: string;
}) {
  const router = useRouter();
  return (
    <SafeAreaView style={s.safe} edges={['top', 'left', 'right']}>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={s.scroll}
      >
        <View style={s.content}>
          {back && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Back"
              onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
              style={s.back}
            >
              <Text style={s.backText}>‹ Back</Text>
            </Pressable>
          )}
          {title && <Text style={s.title}>{title}</Text>}
          {subtitle && <Text style={s.subtitle}>{subtitle}</Text>}
          {children}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
export function Button({
  label,
  onPress,
  secondary = false,
  disabled = false,
  danger = false,
}: {
  label: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.button,
        secondary && s.secondary,
        danger && s.danger,
        disabled && s.disabled,
        pressed && { opacity: 0.82 },
      ]}
    >
      <Text
        style={[
          s.buttonText,
          secondary && { color: colors.green },
          danger && { color: colors.danger },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}
export function Card({ children }: { children: React.ReactNode }) {
  return <View style={s.card}>{children}</View>;
}
export function Label({ children }: { children: React.ReactNode }) {
  return <Text style={s.label}>{children}</Text>;
}
export function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={{ gap: 7 }}>
      <Label>{label}</Label>
      <TextInput
        {...props}
        accessibilityLabel={label}
        placeholderTextColor={colors.muted}
        style={s.input}
      />
    </View>
  );
}
export function Money({ amount }: { amount: number }) {
  return <Text style={s.money}>{amount.toLocaleString('en-US')} UZS</Text>;
}
const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1, paddingBottom: 28 },
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 18,
    paddingTop: 14,
    gap: 14,
  },
  title: { fontSize: 34, fontWeight: '700', color: colors.green, letterSpacing: -1 },
  subtitle: { fontSize: 16, color: colors.muted, lineHeight: 23 },
  back: { minHeight: 56, minWidth: 64, alignSelf: 'flex-start', justifyContent: 'center' },
  backText: { fontSize: 18, fontWeight: '600', color: colors.green },
  button: {
    minHeight: 56,
    backgroundColor: colors.green,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  secondary: { backgroundColor: colors.paper, borderWidth: 1.5, borderColor: colors.green },
  danger: { backgroundColor: colors.paper, borderWidth: 1.5, borderColor: colors.danger },
  disabled: { opacity: 0.42 },
  buttonText: { color: colors.white, fontSize: 18, fontWeight: '700', textAlign: 'center' },
  card: {
    backgroundColor: colors.paper,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  label: { fontSize: 17, color: colors.text, fontWeight: '700' },
  input: {
    backgroundColor: colors.paper,
    borderColor: colors.border,
    borderWidth: 1.4,
    borderRadius: 12,
    minHeight: 56,
    paddingHorizontal: 14,
    fontSize: 18,
    color: colors.text,
  },
  money: { fontSize: 18, fontWeight: '700', color: colors.green, flexShrink: 1 },
});

export const ui = s;
