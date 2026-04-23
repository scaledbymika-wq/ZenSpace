import { LinearGradient } from 'expo-linear-gradient';
import { Image, ImageBackground, Pressable, ScrollView, Text, View } from 'react-native';
import { BookOpen, Leaf, Quote, Settings, Share2, Sparkles } from 'lucide-react-native';

import { theme } from '@/src/theme/theme';

const GARDEN_IMAGE_URI =
  'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80';

export default function GardenScreen() {
  return (
    <View className="flex-1 bg-background">
      {/* Top App Bar */}
      <View className="absolute top-0 left-0 right-0 z-50">
        <View className="bg-white/80 backdrop-blur-md">
          <View className="flex-row items-center justify-between px-6 pt-14 pb-4">
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-full overflow-hidden bg-secondary-container items-center justify-center">
                <Image
                  source={{ uri: 'https://i.pravatar.cc/80?img=13' }}
                  resizeMode="cover"
                  className="w-full h-full"
                />
              </View>
              <Text
                style={{ color: theme.colors.primary, fontFamily: 'PlusJakartaSans_700Bold' }}
                className="text-xl tracking-tight">
                ZenSpace
              </Text>
            </View>
            <Pressable hitSlop={12} className="opacity-70 active:opacity-50">
              <Settings size={22} color="rgba(67,72,64,0.55)" />
            </Pressable>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingTop: 110, paddingBottom: 120, paddingHorizontal: 24, gap: 20 }}>
        {/* Garden Progress Illustration */}
        <View
          className="w-full aspect-square overflow-hidden"
          style={[{ borderRadius: theme.radius.hero }, theme.shadow.low]}>
          <ImageBackground source={{ uri: GARDEN_IMAGE_URI }} className="flex-1">
            <LinearGradient
              colors={['rgba(248,250,248,0)', 'rgba(248,250,248,0.92)']}
              locations={[0, 1]}
              style={{ flex: 1 }}
            />
            <View className="absolute inset-0 items-center justify-end pb-12 px-8">
              <Text
                style={{ fontFamily: 'PlusJakartaSans_600SemiBold', color: theme.colors.primary }}
                className="text-xs tracking-widest mb-2">
                GROWTH STAGE 4
              </Text>
              <Text
                style={{ fontFamily: 'PlusJakartaSans_500Medium', color: theme.colors.onSurface }}
                className="text-[28px] tracking-tight mb-1">
                Your Inner Garden
              </Text>
              <Text
                style={{ fontFamily: 'PlusJakartaSans_400Regular', color: theme.colors.onSurfaceVariant }}
                className="text-base text-center">
                Flourishing with 12 days of{'\n'}mindfulness
              </Text>
            </View>
          </ImageBackground>
        </View>

        {/* Daily Check-in Button */}
        <View className="items-center -mt-10 z-10">
          <Pressable
            style={[
              {
                backgroundColor: theme.colors.primary,
                borderRadius: theme.radius.full,
                paddingHorizontal: 44,
                paddingVertical: 18,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
              },
              theme.shadow.cta,
            ]}
            className="active:opacity-95">
            <Sparkles size={22} color="white" />
            <Text style={{ fontFamily: 'PlusJakartaSans_600SemiBold', color: 'white' }} className="text-[18px]">
              Check-in
            </Text>
          </Pressable>
        </View>

        {/* Daily Quote Card */}
        <View
          className="bg-surface-lowest border border-black/0"
          style={[{ borderRadius: theme.radius.xl, padding: 24 }, { shadowColor: theme.colors.primary, shadowOpacity: 0.05, shadowRadius: 24, shadowOffset: { width: 0, height: 16 }, elevation: 3 }]}>
          <View className="flex-row gap-4">
            <Quote size={34} color="rgba(71,99,68,0.35)" />
            <View className="flex-1">
              <Text
                style={{ fontFamily: 'PlusJakartaSans_400Regular', color: theme.colors.onSurface }}
                className="text-[18px] italic leading-7 mb-4">
                "Nature does not hurry, yet everything is accomplished."
              </Text>
              <View className="flex-row items-center justify-between">
                <Text
                  style={{ fontFamily: 'PlusJakartaSans_600SemiBold', color: theme.colors.onSurfaceVariant }}
                  className="text-xs tracking-widest">
                  LAO TZU
                </Text>
                <Pressable className="flex-row items-center gap-2 active:opacity-60">
                  <Share2 size={16} color={theme.colors.primary} />
                  <Text
                    style={{ fontFamily: 'PlusJakartaSans_600SemiBold', color: theme.colors.primary }}
                    className="text-xs tracking-widest">
                    SHARE
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        {/* Insights Bento Grid */}
        <View className="flex-row gap-4">
          <View
            className="flex-1 justify-between"
            style={{ backgroundColor: 'rgba(232,226,214,0.4)', borderRadius: theme.radius.xl, padding: 20, aspectRatio: 1 }}>
            <View
              className="w-10 h-10 items-center justify-center"
              style={{ borderRadius: 14, backgroundColor: 'rgba(203,235,195,0.75)' }}>
              <Leaf size={18} color={theme.colors.primary} />
            </View>
            <View>
              <Text
                style={{ fontFamily: 'PlusJakartaSans_600SemiBold', color: theme.colors.onSurfaceVariant }}
                className="text-xs tracking-widest mb-1">
                STREAK
              </Text>
              <Text style={{ fontFamily: 'PlusJakartaSans_500Medium', color: theme.colors.onSurface }} className="text-[22px]">
                12 Days
              </Text>
            </View>
          </View>

          <View
            className="flex-1 justify-between"
            style={{ backgroundColor: 'rgba(88,121,140,0.10)', borderRadius: theme.radius.xl, padding: 20, aspectRatio: 1 }}>
            <View
              className="w-10 h-10 items-center justify-center"
              style={{ borderRadius: 14, backgroundColor: 'rgba(197,231,253,0.9)' }}>
              <Sparkles size={18} color={theme.colors.tertiary} />
            </View>
            <View>
              <Text
                style={{ fontFamily: 'PlusJakartaSans_600SemiBold', color: theme.colors.onSurfaceVariant }}
                className="text-xs tracking-widest mb-1">
                CALM SCORE
              </Text>
              <Text style={{ fontFamily: 'PlusJakartaSans_500Medium', color: theme.colors.onSurface }} className="text-[22px]">
                84
              </Text>
            </View>
          </View>
        </View>

        {/* Recent Reflections */}
        <View className="gap-3">
          <View className="flex-row items-center justify-between px-2">
            <Text
              style={{ fontFamily: 'PlusJakartaSans_600SemiBold', color: theme.colors.onSurfaceVariant }}
              className="text-xs tracking-widest">
              LATEST REFLECTIONS
            </Text>
            <Pressable className="active:opacity-60">
              <Text style={{ fontFamily: 'PlusJakartaSans_600SemiBold', color: theme.colors.primary }} className="text-xs tracking-widest">
                VIEW ALL
              </Text>
            </Pressable>
          </View>

          <ReflectionRow
            tint="primary"
            title="Grateful for morning dew"
            subtitle="Yesterday, 08:45 AM"
          />
          <ReflectionRow tint="tertiary" title="Mindful breathing session" subtitle="2 days ago, 09:30 PM" />
        </View>
      </ScrollView>
    </View>
  );
}

function ReflectionRow({
  tint,
  title,
  subtitle,
}: {
  tint: 'primary' | 'tertiary';
  title: string;
  subtitle: string;
}) {
  const bg = tint === 'primary' ? 'rgba(203,235,195,0.8)' : 'rgba(197,231,253,0.85)';
  const iconColor = tint === 'primary' ? theme.colors.primary : theme.colors.tertiary;

  return (
    <Pressable
      className="bg-white active:bg-black/[0.02]"
      style={{
        borderRadius: 18,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
      }}>
      <View style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
        <BookOpen size={18} color={iconColor} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: 'PlusJakartaSans_500Medium', color: theme.colors.onSurface }} className="text-[15px] mb-1">
          {title}
        </Text>
        <Text style={{ fontFamily: 'PlusJakartaSans_400Regular', color: theme.colors.onSurfaceVariant }} className="text-xs">
          {subtitle}
        </Text>
      </View>
    </Pressable>
  );
}
