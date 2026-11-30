import {
  createStaticNavigation,
  type StaticParamList,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '@/screens/HomeScreen/HomeScreen';
import { MovieDetailsScreen } from '@/screens/MovieDetailsScreen/MovieDetailsScreen';
import { colors, typography } from '@/theme';

const RootStack = createNativeStackNavigator({
  initialRouteName: 'Home',
  screenOptions: {
    headerStyle: {
      backgroundColor: colors.background,
    },
    headerTintColor: colors.text,
    headerTitleStyle: {
      color: colors.text,
      fontSize: typography.body.fontSize,
      fontWeight: typography.title.fontWeight,
    },
    headerShadowVisible: false,
    statusBarStyle: 'light',
    contentStyle: {
      backgroundColor: colors.background,
    },
  },
  screens: {
    Home: {
      screen: HomeScreen,
      options: {
        title: 'Home',
      },
    },
    MovieDetails: {
      screen: MovieDetailsScreen,
      options: {
        title: 'Details',
      },
    },
  },
});

export type RootStackParamList = StaticParamList<typeof RootStack>;

type RootStackType = typeof RootStack;

declare module '@react-navigation/core' {
  interface RootNavigator extends RootStackType {}
}

const Navigation = createStaticNavigation(RootStack);

export function RootNavigator() {
  return <Navigation />;
}
