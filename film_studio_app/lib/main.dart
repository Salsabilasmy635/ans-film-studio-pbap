import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:provider/provider.dart';
import 'providers/auth_provider.dart';
import 'providers/film_provider.dart';
import 'screens/login_screen.dart';
import 'screens/home_screen.dart';
import 'screens/register_screen.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
    DeviceOrientation.portraitDown,
  ]);
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.light,
    ),
  );
  runApp(const FilmStudioApp());
}

// ─── Palet Warna ─────────────────────────────────────────────────────────────
class AppColors {
  static const bgVoid      = Color(0xFF05070F);
  static const bgCard      = Color(0xFF0C0F1E);
  static const bgSurface   = Color(0xFF111627);
  static const bgElevated  = Color(0xFF161C30);
  static const accentCyan  = Color(0xFF38BDF8);
  static const accentGold  = Color(0xFFF59E0B);
  static const accentRose  = Color(0xFFFB7185);
  static const textPrimary   = Color(0xFFF0F4FF);
  static const textSecondary = Color(0xFF8892AA);
  static const textMuted     = Color(0xFF4A5370);
  static const borderSubtle  = Color(0x0FFFFFFF);
  static const navbarBg      = Color(0xF20A0C16);
}

// ─── Root App ─────────────────────────────────────────────────────────────────
class FilmStudioApp extends StatelessWidget {
  const FilmStudioApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiProvider(
      providers: [
        ChangeNotifierProvider(
          create: (_) => AuthProvider()..loadSavedToken(),
        ),
        ChangeNotifierProvider(
          create: (_) => FilmProvider(),
        ),
      ],
      child: MaterialApp(
        title: 'Film Studio DB',
        debugShowCheckedModeBanner: false,
        theme: _buildTheme(),
        routes: {
          '/':     (_) => const LoginScreen(),
          '/register': (_) => const RegisterScreen(),
          '/home': (_) => const HomeScreen(),
        },
        initialRoute: '/',
      ),
    );
  }

  ThemeData _buildTheme() {
    final base = ColorScheme.fromSeed(
      seedColor: AppColors.accentCyan,
      brightness: Brightness.dark,
    ).copyWith(
      surface: AppColors.bgVoid,
      onSurface: AppColors.textPrimary,
      primary: AppColors.accentCyan,
      onPrimary: AppColors.bgVoid,
      secondary: AppColors.accentGold,
      onSecondary: AppColors.bgVoid,
      tertiary: AppColors.accentRose,
      error: AppColors.accentRose,
      surfaceContainerHighest: AppColors.bgElevated,
      outline: AppColors.borderSubtle,
    );

    return ThemeData(
      useMaterial3: true,
      colorScheme: base,
      scaffoldBackgroundColor: AppColors.bgVoid,
      appBarTheme: const AppBarTheme(
        backgroundColor: AppColors.navbarBg,
        foregroundColor: AppColors.textPrimary,
        elevation: 0,
        scrolledUnderElevation: 0,
        centerTitle: false,
        iconTheme: IconThemeData(color: AppColors.textSecondary),
      ),
      cardTheme: CardThemeData(
        color: AppColors.bgCard,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(12),
          side: const BorderSide(color: AppColors.borderSubtle),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: AppColors.bgSurface,
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.borderSubtle),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.borderSubtle),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(10),
          borderSide: const BorderSide(color: AppColors.accentCyan, width: 1.5),
        ),
        hintStyle: const TextStyle(color: AppColors.textMuted),
        contentPadding:
            const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.accentCyan,
          foregroundColor: AppColors.bgVoid,
          elevation: 0,
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 12),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(8),
          ),
          textStyle: const TextStyle(
            fontWeight: FontWeight.w600,
            fontSize: 14,
          ),
        ),
      ),
      textTheme: const TextTheme(
        bodyLarge:  TextStyle(color: AppColors.textPrimary,   fontSize: 15),
        bodyMedium: TextStyle(color: AppColors.textSecondary, fontSize: 13),
        bodySmall:  TextStyle(color: AppColors.textMuted,     fontSize: 11),
        titleLarge: TextStyle(
          color: AppColors.textPrimary,
          fontSize: 20,
          fontWeight: FontWeight.w700,
        ),
        titleMedium: TextStyle(
          color: AppColors.textPrimary,
          fontSize: 16,
          fontWeight: FontWeight.w600,
        ),
      ),
    );
  }
}