import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../main.dart';
import '../providers/auth_provider.dart';

class RegisterScreen extends StatefulWidget {
  const RegisterScreen({super.key});

  @override
  State<RegisterScreen> createState() => _RegisterScreenState();
}

class _RegisterScreenState extends State<RegisterScreen> {
  final _formKey      = GlobalKey<FormState>();
  final _usernameCtrl = TextEditingController();
  final _emailCtrl    = TextEditingController();
  final _passCtrl     = TextEditingController();
  final _confirmCtrl  = TextEditingController();
  bool _obscurePass    = true;
  bool _obscureConfirm = true;

  @override
  void dispose() {
    _usernameCtrl.dispose();
    _emailCtrl.dispose();
    _passCtrl.dispose();
    _confirmCtrl.dispose();
    super.dispose();
  }

  Future<void> _handleRegister() async {
    if (!_formKey.currentState!.validate()) return;
    FocusScope.of(context).unfocus();

    final auth  = context.read<AuthProvider>();
    final error = await auth.register(
      _usernameCtrl.text.trim(),
      _emailCtrl.text.trim(),
      _passCtrl.text,
    );

    if (!mounted) return;

    if (error == null) {
      // Sukses → balik ke login + snackbar
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          backgroundColor: AppColors.bgCard,
          behavior: SnackBarBehavior.floating,
          shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(10)),
          content: const Row(children: [
            Icon(Icons.check_circle_outline_rounded,
                color: AppColors.accentCyan, size: 18),
            SizedBox(width: 8),
            Text('Akun berhasil dibuat! Silakan login.',
                style: TextStyle(color: AppColors.textPrimary)),
          ]),
        ),
      );
      Navigator.of(context).pushReplacementNamed('/');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bgVoid,
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            padding:
                const EdgeInsets.symmetric(horizontal: 24, vertical: 32),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                _buildHeader(),
                const SizedBox(height: 32),
                _buildForm(),
                const SizedBox(height: 20),
                // Link ke Login
                Row(mainAxisAlignment: MainAxisAlignment.center, children: [
                  const Text('Sudah punya akun? ',
                      style: TextStyle(
                          color: AppColors.textSecondary, fontSize: 13)),
                  GestureDetector(
                    onTap: () =>
                        Navigator.of(context).pushReplacementNamed('/'),
                    child: const Text(
                      'Masuk di sini',
                      style: TextStyle(
                        color: AppColors.accentCyan,
                        fontSize: 13,
                        fontWeight: FontWeight.w700,
                      ),
                    ),
                  ),
                ]),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildHeader() {
    return Column(children: [
      Container(
        width: 72, height: 72,
        decoration: BoxDecoration(
          gradient: const LinearGradient(
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
            colors: [Color(0xFF0EA5E9), Color(0xFF6366F1)],
          ),
          borderRadius: BorderRadius.circular(20),
          boxShadow: const [
            BoxShadow(
                color: Color(0x4D38BDF8), blurRadius: 28, spreadRadius: 2)
          ],
        ),
        child: const Icon(Icons.movie_creation_outlined,
            color: Colors.white, size: 36),
      ),
      const SizedBox(height: 20),
      ShaderMask(
        shaderCallback: (b) => const LinearGradient(
          colors: [Color(0xFFF0F4FF), Color(0xFF38BDF8)],
        ).createShader(b),
        child: const Text(
          'FILM STUDIO DB',
          style: TextStyle(
            color: Colors.white, fontSize: 24,
            fontWeight: FontWeight.w800, letterSpacing: 2.0,
          ),
        ),
      ),
      const SizedBox(height: 8),
      const Text(
        'Buat akun untuk mulai eksplorasi',
        style:
            TextStyle(color: AppColors.textSecondary, fontSize: 13),
        textAlign: TextAlign.center,
      ),
    ]);
  }

  Widget _buildForm() {
    return Consumer<AuthProvider>(
      builder: (context, auth, _) {
        final isLoading = auth.status == AuthStatus.loading;
        return Container(
          padding: const EdgeInsets.all(24),
          decoration: BoxDecoration(
            color: AppColors.bgCard,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: AppColors.borderSubtle),
          ),
          child: Form(
            key: _formKey,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                // Error banner
                if (auth.status == AuthStatus.error) ...[
                  _buildErrorBanner(auth.errorMessage),
                  const SizedBox(height: 16),
                ],

                // Username
                _label('Username'),
                const SizedBox(height: 6),
                TextFormField(
                  controller: _usernameCtrl,
                  onChanged: (_) => auth.resetError(),
                  style: const TextStyle(color: AppColors.textPrimary),
                  decoration: const InputDecoration(
                    hintText: 'Buat username',
                    prefixIcon: Icon(Icons.person_outline_rounded,
                        color: AppColors.textMuted, size: 18),
                  ),
                  validator: (v) => (v == null || v.trim().isEmpty)
                      ? 'Username wajib diisi'
                      : (v.trim().length < 3
                          ? 'Username minimal 3 karakter'
                          : null),
                ),
                const SizedBox(height: 14),

                // Email
                _label('Email'),
                const SizedBox(height: 6),
                TextFormField(
                  controller: _emailCtrl,
                  onChanged: (_) => auth.resetError(),
                  keyboardType: TextInputType.emailAddress,
                  style: const TextStyle(color: AppColors.textPrimary),
                  decoration: const InputDecoration(
                    hintText: 'Masukkan email',
                    prefixIcon: Icon(Icons.email_outlined,
                        color: AppColors.textMuted, size: 18),
                  ),
                  validator: (v) {
                    if (v == null || v.trim().isEmpty) {
                      return 'Email wajib diisi';
                    }
                    if (!RegExp(r'^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$')
                        .hasMatch(v.trim())) {
                      return 'Format email tidak valid';
                    }
                    return null;
                  },
                ),
                const SizedBox(height: 14),

                // Password
                _label('Password'),
                const SizedBox(height: 6),
                TextFormField(
                  controller: _passCtrl,
                  onChanged: (_) => auth.resetError(),
                  obscureText: _obscurePass,
                  style: const TextStyle(color: AppColors.textPrimary),
                  decoration: InputDecoration(
                    hintText: 'Buat password',
                    prefixIcon: const Icon(Icons.lock_outline_rounded,
                        color: AppColors.textMuted, size: 18),
                    suffixIcon: IconButton(
                      icon: Icon(
                        _obscurePass
                            ? Icons.visibility_off_outlined
                            : Icons.visibility_outlined,
                        color: AppColors.textMuted, size: 18,
                      ),
                      onPressed: () =>
                          setState(() => _obscurePass = !_obscurePass),
                    ),
                  ),
                  validator: (v) => (v == null || v.isEmpty)
                      ? 'Password wajib diisi'
                      : (v.length < 6
                          ? 'Password minimal 6 karakter'
                          : null),
                ),
                const SizedBox(height: 14),

                // Konfirmasi Password
                _label('Konfirmasi Password'),
                const SizedBox(height: 6),
                TextFormField(
                  controller: _confirmCtrl,
                  obscureText: _obscureConfirm,
                  style: const TextStyle(color: AppColors.textPrimary),
                  decoration: InputDecoration(
                    hintText: 'Ulangi password',
                    prefixIcon: const Icon(Icons.lock_outline_rounded,
                        color: AppColors.textMuted, size: 18),
                    suffixIcon: IconButton(
                      icon: Icon(
                        _obscureConfirm
                            ? Icons.visibility_off_outlined
                            : Icons.visibility_outlined,
                        color: AppColors.textMuted, size: 18,
                      ),
                      onPressed: () => setState(
                          () => _obscureConfirm = !_obscureConfirm),
                    ),
                  ),
                  validator: (v) => v != _passCtrl.text
                      ? 'Password tidak cocok'
                      : null,
                ),
                const SizedBox(height: 24),

                // Tombol Daftar
                SizedBox(
                  height: 48,
                  child: ElevatedButton(
                    onPressed: isLoading ? null : _handleRegister,
                    style: ElevatedButton.styleFrom(
                      backgroundColor: AppColors.accentCyan,
                      disabledBackgroundColor:
                          AppColors.accentCyan.withOpacity(0.5),
                      shape: RoundedRectangleBorder(
                          borderRadius: BorderRadius.circular(10)),
                    ),
                    child: isLoading
                        ? const SizedBox(
                            width: 20, height: 20,
                            child: CircularProgressIndicator(
                                strokeWidth: 2.5,
                                color: AppColors.bgVoid),
                          )
                        : const Text('Daftar Sekarang',
                            style: TextStyle(
                              color: AppColors.bgVoid,
                              fontWeight: FontWeight.w700,
                              fontSize: 15,
                            )),
                  ),
                ),
              ],
            ),
          ),
        );
      },
    );
  }

  Widget _buildErrorBanner(String msg) => Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(
          color: AppColors.accentRose.withOpacity(0.1),
          borderRadius: BorderRadius.circular(8),
          border:
              Border.all(color: AppColors.accentRose.withOpacity(0.4)),
        ),
        child: Row(children: [
          const Icon(Icons.error_outline_rounded,
              color: AppColors.accentRose, size: 16),
          const SizedBox(width: 8),
          Expanded(
            child: Text(msg,
                style: const TextStyle(
                    color: AppColors.accentRose, fontSize: 12)),
          ),
        ]),
      );

  Widget _label(String text) => Text(text,
      style: const TextStyle(
          color: AppColors.textSecondary,
          fontSize: 13,
          fontWeight: FontWeight.w500));
}