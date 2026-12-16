# FolioCraft ProGuard / R8 Rules
# Preserves Capacitor core bridge, plugin annotations, JS interfaces, and stack traces.

-keep class com.getcapacitor.** { *; }
-keep class com.capacitorjs.** { *; }
-keep class com.benuzer.foliocraft.** { *; }

-keep @com.getcapacitor.annotation.CapacitorPlugin class * { *; }
-keepclassmembers class * {
    @com.getcapacitor.PluginMethod *;
    @android.webkit.JavascriptInterface <methods>;
}

-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod,SourceFile,LineNumberTable

# Capacitor Cordova compatibility layer
-keep class org.apache.cordova.** { *; }
-dontwarn org.apache.cordova.**
