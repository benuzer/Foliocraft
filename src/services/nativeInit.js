import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

export async function initializeNativeShell() {
    if (!Capacitor.isNativePlatform()) {
        return;
    }

    try {
        await StatusBar.setOverlaysWebView({ overlay: false });
        await StatusBar.setStyle({ style: Style.Dark });
        if (Capacitor.getPlatform() === 'android') {
            await StatusBar.setBackgroundColor({ color: '#4f46e5' });
        }
    } catch {
        // StatusBar plugin may be unavailable on some devices
    }

    try {
        await SplashScreen.hide();
    } catch {
        // SplashScreen may already be hidden
    }
}
