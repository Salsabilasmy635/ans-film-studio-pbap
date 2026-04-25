import 'dart:convert';
import 'package:flutter/foundation.dart';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';

enum AuthStatus { idle, loading, success, error }

class AuthProvider extends ChangeNotifier {
  AuthStatus _status       = AuthStatus.idle;
  String     _errorMessage = '';
  String     _token        = '';
  String     _username     = '';
  String     _role         = 'user';

  AuthStatus get status       => _status;
  String     get errorMessage => _errorMessage;
  String     get token        => _token;
  String     get username     => _username;
  String     get role         => _role;
  bool       get isLoggedIn   => _token.isNotEmpty;

  static const String _baseUrl = 'http://192.168.100.5:3000';

  Future<void> loadSavedToken() async {
    final prefs = await SharedPreferences.getInstance();
    final saved = prefs.getString('jwt_token') ?? '';
    if (saved.isNotEmpty) {
      _token    = saved;
      _username = _decodeUsername(saved);
      _status   = AuthStatus.success;
      notifyListeners();
    }
  }

  Future<void> login(String identifier, String password) async {
    _status       = AuthStatus.loading;
    _errorMessage = '';
    notifyListeners();

    try {
      final response = await http.post(
        Uri.parse('$_baseUrl/api/auth/login'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'email':    identifier,
          'password': password,
        }),
      ).timeout(const Duration(seconds: 10));

      final data = jsonDecode(response.body);

      if (response.statusCode == 200) {
        final rawToken = data['token']       ??
                         data['accessToken'] ??
                         data['access_token'] ?? '';

        if (rawToken.isEmpty) {
          _setError('Token tidak ditemukan di response.');
          return;
        }

        _token    = rawToken;
        _username = _decodeUsername(rawToken);
        _status   = AuthStatus.success;

        final prefs = await SharedPreferences.getInstance();
        await prefs.setString('jwt_token', _token);
        notifyListeners();
      } else {
        final msg = data['message'] ?? data['error'] ??
            'Login gagal (${response.statusCode})';
        _setError(msg.toString());
      }
    } on Exception catch (e) {
      _setError('Tidak dapat terhubung ke server.\n$e');
    }
  }

  Future<String?> register(
      String username, String email, String password) async {
    _status       = AuthStatus.loading;
    _errorMessage = '';
    notifyListeners();

    try {
      final response = await http.post(
        Uri.parse('$_baseUrl/api/auth/register'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({
          'username': username,
          'email':    email,
          'password': password,
        }),
      ).timeout(const Duration(seconds: 10));

      final data = jsonDecode(response.body);

      if (response.statusCode == 201) {
        _status = AuthStatus.idle;
        notifyListeners();
        return null;
      } else {
        final msg = data['message'] ?? 'Registrasi gagal';
        _setError(msg.toString());
        return msg.toString();
      }
    } on Exception catch (e) {
      _setError('Tidak dapat terhubung ke server.\n$e');
      return e.toString();
    }
  }

  Future<void> logout() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove('jwt_token');
    _token    = '';
    _username = '';
    _role     = 'user';
    _status   = AuthStatus.idle;
    notifyListeners();
  }

  void resetError() {
    if (_status == AuthStatus.error) {
      _status       = AuthStatus.idle;
      _errorMessage = '';
      notifyListeners();
    }
  }

  void _setError(String msg) {
    _status       = AuthStatus.error;
    _errorMessage = msg;
    notifyListeners();
  }

  String _decodeUsername(String token) {
    try {
      final parts = token.split('.');
      if (parts.length != 3) return 'User';
      final payload = jsonDecode(
        utf8.decode(base64Url.decode(base64Url.normalize(parts[1]))),
      );
      _role = payload['role'] as String? ?? 'admin'; 
      return payload['username'] ??
             payload['name']     ??
             (payload['email'] as String?)?.split('@')[0] ??
             'User';
    } catch (_) {
      return 'User';
    }
  }
}