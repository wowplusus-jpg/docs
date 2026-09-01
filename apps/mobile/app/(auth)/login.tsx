import { useState } from 'react';
import { View, Text, TextInput, Pressable, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '@/lib/supabase';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSignIn() {
    if (!email || !password) {
      setError('Enter your email and password.');
      return;
    }
    setError(null);
    setIsSubmitting(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setIsSubmitting(false);
    if (signInError) {
      setError('Invalid email or password.');
    }
    // On success, RootLayoutNav's session listener handles navigation.
  }

  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        className="flex-1 justify-center px-6"
      >
        <Text className="mb-8 text-center text-xl font-semibold text-primary-700">
          WOW Janitorial
        </Text>

        <View className="gap-4 rounded-lg border border-neutral-200 bg-white p-5">
          <View>
            <Text className="mb-1.5 text-sm font-medium text-neutral-700">Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              accessibilityLabel="Email"
              className="h-12 rounded-md border border-neutral-300 px-3 text-base text-neutral-900"
            />
          </View>

          <View>
            <Text className="mb-1.5 text-sm font-medium text-neutral-700">Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoComplete="current-password"
              accessibilityLabel="Password"
              className="h-12 rounded-md border border-neutral-300 px-3 text-base text-neutral-900"
            />
          </View>

          {error && (
            <Text accessibilityRole="alert" className="text-sm font-medium text-danger-600">
              {error}
            </Text>
          )}

          <Pressable
            onPress={handleSignIn}
            disabled={isSubmitting}
            accessibilityRole="button"
            className="h-12 items-center justify-center rounded-md bg-primary-600 active:bg-primary-700 disabled:opacity-70"
          >
            {isSubmitting ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text className="text-base font-semibold text-white">Sign in</Text>
            )}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
