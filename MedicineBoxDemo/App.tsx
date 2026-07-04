/**
 * @format
 */

import React from 'react';
import {SafeAreaView, StatusBar, useColorScheme} from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import {appStyles as styles} from './src/styles/app';
import {Colors} from './src/constants/colors';

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={Colors.background}
      />
      <HomeScreen />
    </SafeAreaView>
  );
}

export default App;
