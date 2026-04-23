import React from 'react';
import { Tabs } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { BlurView } from 'expo-blur';
import { BarChart3, BookOpen, Leaf, Wind } from 'lucide-react-native';

import { theme } from '@/src/theme/theme';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

type TabButtonProps = {
  children: React.ReactNode;
  accessibilityState?: { selected?: boolean };
  onPress?: (...args: any[]) => void;
  onLongPress?: ((...args: any[]) => void) | null;
};

function TabButton({ children, accessibilityState, onPress, onLongPress }: TabButtonProps) {
  const focused = !!accessibilityState?.selected;
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      className={[
        'flex-1 items-center justify-center py-2 mx-1 rounded-2xl',
        focused ? 'bg-primary/10' : 'bg-transparent',
      ].join(' ')}>
      {children}
    </Pressable>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: useClientOnlyValue(false, true),
        tabBarShowLabel: true,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: 'rgba(67, 72, 64, 0.45)',
        tabBarLabelStyle: {
          fontFamily: 'PlusJakartaSans_500Medium',
          fontSize: 11,
          letterSpacing: 0.6,
          textTransform: 'uppercase',
          marginTop: 2,
        },
        tabBarStyle: {
          position: 'absolute',
          left: 16,
          right: 16,
          bottom: 16,
          height: 74,
          borderTopWidth: 0,
          backgroundColor: 'transparent',
          borderRadius: 32,
          overflow: 'hidden',
          shadowColor: theme.colors.primary,
          shadowOpacity: 0.08,
          shadowRadius: 40,
          shadowOffset: { width: 0, height: -12 },
          elevation: 10,
        },
        tabBarBackground: () => (
          <BlurView
            intensity={65}
            tint="light"
            style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.72)' }}
          />
        ),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Garden',
          tabBarButton: (props) => <TabButton {...props} />,
          tabBarIcon: ({ color, size }) => <Leaf color={color} size={size ?? 22} />,
          tabBarLabel: ({ color }) => (
            <Text style={{ color, fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11, letterSpacing: 0.6 }}>
              GARDEN
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: 'Journal',
          tabBarButton: (props) => <TabButton {...props} />,
          tabBarIcon: ({ color, size }) => <BookOpen color={color} size={size ?? 22} />,
          tabBarLabel: ({ color }) => (
            <Text style={{ color, fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11, letterSpacing: 0.6 }}>
              JOURNAL
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="zen"
        options={{
          title: 'Zen',
          tabBarButton: (props) => <TabButton {...props} />,
          tabBarIcon: ({ color, size }) => <Wind color={color} size={size ?? 22} />,
          tabBarLabel: ({ color }) => (
            <Text style={{ color, fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11, letterSpacing: 0.6 }}>
              ZEN
            </Text>
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: 'Stats',
          tabBarButton: (props) => <TabButton {...props} />,
          tabBarIcon: ({ color, size }) => <BarChart3 color={color} size={size ?? 22} />,
          tabBarLabel: ({ color }) => (
            <Text style={{ color, fontFamily: 'PlusJakartaSans_500Medium', fontSize: 11, letterSpacing: 0.6 }}>
              STATS
            </Text>
          ),
        }}
      />
    </Tabs>
  );
}
