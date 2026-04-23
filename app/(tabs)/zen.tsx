import { Text, View } from 'react-native';

export default function ZenScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center">
      <Text style={{ fontFamily: 'PlusJakartaSans_500Medium' }} className="text-on-surface">
        Zen (breathing exercise next)
      </Text>
    </View>
  );
}

