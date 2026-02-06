import { useCallback, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
// import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';

/**
 * Scan Screen — the core of the app.
 *
 * Two modes:
 * 1. "Quick scan" (v1) — take a photo of a shelf, send to server for
 *    vision LLM recognition. No on-device CV.
 * 2. "Live scan" (v2) — continuous camera with on-device spine detection,
 *    AR overlay, progressive recognition.
 *
 * Starting with v1 (quick scan) since it needs zero R&D.
 */
export default function ScanScreen() {
  const router = useRouter();
  const [mode, setMode] = useState<'ready' | 'capturing' | 'processing'>('ready');

  // TODO: Uncomment when running on device with react-native-vision-camera installed
  // const { hasPermission, requestPermission } = useCameraPermission();
  // const device = useCameraDevice('back');
  // const cameraRef = useRef<Camera>(null);

  const handleCapture = useCallback(async () => {
    setMode('capturing');

    // TODO: Capture photo from camera
    // const photo = await cameraRef.current?.takePhoto({
    //   qualityPrioritization: 'quality',
    //   flash: 'off',
    // });

    setMode('processing');

    // TODO: Convert to base64 and send to server
    // const base64 = await FileSystem.readAsStringAsync(photo.path, {
    //   encoding: FileSystem.EncodingType.Base64,
    // });
    //
    // const response = await fetch(`${API_URL}/api/v1/scan/recognize-shelf`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ sessionId: uuid(), imageBase64: base64 }),
    // });
    //
    // const results = await response.json();
    // router.push({ pathname: '/results', params: { data: JSON.stringify(results) } });

    // Placeholder: simulate processing
    setTimeout(() => {
      setMode('ready');
      router.push('/results');
    }, 2000);
  }, [router]);

  return (
    <View style={styles.container}>
      {/* Camera preview area */}
      <View style={styles.cameraContainer}>
        {/* TODO: Replace with actual Camera component */}
        <View style={styles.cameraPlaceholder}>
          <Text style={styles.cameraPlaceholderText}>
            Camera Preview{'\n'}(requires device build)
          </Text>
        </View>

        {/* Scanning overlay */}
        {mode === 'processing' && (
          <View style={styles.processingOverlay}>
            <ActivityIndicator size="large" color="#e94560" />
            <Text style={styles.processingText}>Identifying books...</Text>
          </View>
        )}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.captureButton, mode !== 'ready' && styles.captureButtonDisabled]}
          onPress={handleCapture}
          disabled={mode !== 'ready'}
        >
          <View style={styles.captureButtonInner} />
        </TouchableOpacity>

        <View style={styles.placeholder} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  cameraContainer: {
    flex: 1,
    position: 'relative',
  },
  cameraPlaceholder: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraPlaceholderText: {
    color: '#555',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  processingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  processingText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 24,
    paddingBottom: 48,
    backgroundColor: '#000',
  },
  backButton: {
    width: 80,
  },
  backButtonText: {
    color: '#e94560',
    fontSize: 16,
    fontWeight: '600',
  },
  captureButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButtonDisabled: {
    opacity: 0.4,
  },
  captureButtonInner: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#fff',
  },
  placeholder: {
    width: 80,
  },
});
