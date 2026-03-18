import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { WebView } from 'react-native-webview';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';

export default function TpassScreen() {
  const router = useRouter();

  return (
    <WebView
      source={{ uri: 'https://tpass-lake.vercel.app/track' }}
      renderLoading={() => (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#9B7FD4" />
        </View>
      )}
      startInLoadingState
    />
  );
}

const styles = StyleSheet.create({
  loading: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0D0D0D',
  },
});
