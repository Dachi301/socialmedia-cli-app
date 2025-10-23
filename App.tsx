/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StyleSheet, Text } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
  SafeAreaView
} from 'react-native-safe-area-context';

function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Text style={styles.customText}>ფონტი დაემატა</Text>
        <Text>Whe'reas recognition of the inherent dignity</Text>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  customText: {
    fontFamily: 'BPGNinoMtavruli-Bold',
    fontSize: 50,
    fontWeight: "700",
  },
});

export default App;
