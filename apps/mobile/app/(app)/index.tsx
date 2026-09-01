import { useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCurrentProfile, type CurrentProfile } from '@wow/auth';
import { supabase } from '@/lib/supabase';

export default function HomeScreen() {
  const [profile, setProfile] = useState<CurrentProfile | null>(null);
  const [organizationName, setOrganizationName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const currentProfile = await getCurrentProfile(supabase);
      if (cancelled) return;
      setProfile(currentProfile);

      const { data: organization } = await supabase
        .from('organizations')
        .select('name')
        .eq('id', currentProfile.organizationId)
        .single();

      if (!cancelled) {
        setOrganizationName(organization?.name ?? null);
        setIsLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (isLoading || !profile) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-neutral-50">
        <ActivityIndicator size="large" color="#147460" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-neutral-50 px-6 pt-8">
      <Text className="text-2xl font-semibold text-neutral-900">
        Welcome, {profile.displayName.split(' ')[0]}
      </Text>
      <Text className="mt-1 text-base text-neutral-600">
        {organizationName ?? 'Your organization'} · {profile.role.replace('_', ' ')}
      </Text>

      <View className="mt-8 rounded-lg border border-dashed border-neutral-300 bg-white p-6">
        <Text className="text-base font-medium text-neutral-700">
          Today&apos;s Route lands in Phase 2
        </Text>
        <Text className="mt-1 text-sm text-neutral-500">
          Once schedules, locations and assignments exist, this screen becomes your daily
          navigate → arrive → clock in → tasks → clock out flow.
        </Text>
      </View>

      <Pressable
        onPress={() => supabase.auth.signOut()}
        accessibilityRole="button"
        className="mt-8 h-12 items-center justify-center rounded-md border border-neutral-300 active:bg-neutral-100"
      >
        <Text className="text-base font-medium text-neutral-700">Sign out</Text>
      </Pressable>
    </SafeAreaView>
  );
}
