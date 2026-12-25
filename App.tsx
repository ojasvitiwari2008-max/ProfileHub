import {
  ActivityIndicator,
  Platform,
  StyleSheet,
  View,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  ProfileProvider,
  useProfile,
} from './src/context/ProfileContext';

import { RootNavigator } from './src/navigation/RootNavigator';

import {
  ThemeProvider,
  useTheme,
} from './src/theme';

function AppShell() {
  const { colors, isDark, isReady } = useTheme();
  const { isLoaded } = useProfile();

  const outerBg = isDark ? '#0B0A10' : '#ECECF3';

  if (!isReady || !isLoaded) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <ActivityIndicator
          size="large"
          color={colors.primaryContainer}
        />
      </View>
    );
  }

  if (Platform.OS === 'web') {
    return (
      <View style={[styles.webOuter, { backgroundColor: outerBg }]}>
        <View
          style={[
            styles.webFrame,
            {
              backgroundColor: colors.background,
              borderColor: colors.outlineVariant,
            },
          ]}
        >
          <StatusBar style={isDark ? 'light' : 'dark'} />
          <RootNavigator />
        </View>
      </View>
    );
  }

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <RootNavigator />
    </>
  );
}

export default function App() {
  const [fontsLoaded, fontError] = useFonts(MaterialIcons.font);

  if (!fontsLoaded && !fontError) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#4F46E5" />
      </View>
    );
  }

  if (fontError) {
    console.warn('MaterialIcons font failed to load:', fontError);
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ProfileProvider>
          <AppShell />
        </ProfileProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F7FA',
  },

  webOuter: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  webFrame: {
    flex: 1,
    width: '100%',
    maxWidth: 430,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderRightWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
  },
});