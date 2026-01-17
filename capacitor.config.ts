import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.birotuzla.app',
  appName: 'Biro Tuzla Smart',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;