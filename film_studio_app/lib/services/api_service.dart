import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/film.dart';

class ApiService {
  //  GANTI INI dengan base URL backend 
  // Kalau test di emulator Android: http://10.0.2.2:3000
  // Kalau test di HP fisik: http://<IP_LAPTOP_KAMU>:3000
  // Kalau sudah deploy: https://your-domain.com
  static const String baseUrl = 'http://192.168.100.5:3000';

  // GANTI endpoint login sesuai backend
  // Kemungkinan: /api/login atau /api/auth/login atau /api/auth
  static const String loginEndpoint = '/api/auth/login';

  //  GANTI endpoint films sesuai backend
  static const String filmsEndpoint = '/api/movies';

  /// Login dan kembalikan JWT token
  Future<String> login(String username, String password) async {
    final url = Uri.parse('$baseUrl$loginEndpoint');

    final response = await http.post(
      url,
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({
        //  Sesuaikan key field ini dengan yang diexpect backend 
        // Kemungkinan: 'username' atau 'email'
        'email': username,
        'password': password,
      }),
    );

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);

      //  Sesuaikan key token dengan response backend
      // Kemungkinan: data['token'] atau data['access_token'] atau data['data']['token']
      final token = data['token'] ?? data['access_token'];

      if (token == null) {
        throw Exception('Token tidak ditemukan dalam response');
      }

      return token.toString();
    } else if (response.statusCode == 401) {
      throw Exception('Username atau password salah');
    } else {
      final body = jsonDecode(response.body);
      throw Exception(body['message'] ?? 'Login gagal');
    }
  }

  /// Ambil daftar semua film
  Future<List<Film>> getFilms(String token) async {
    final url = Uri.parse('$baseUrl$filmsEndpoint');

    final response = await http.get(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $token',
      },
    );

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);

      //  Sesuaikan dengan struktur response API:
      // Kalau response langsung array: data as List
      // Kalau response { "data": [...] }: data['data'] as List
      // Kalau response { "films": [...] }: data['films'] as List
      List<dynamic> filmList;
      if (data is List) {
        filmList = data;
      } else if (data is Map) {
        filmList = data['data'] ?? data['films'] ?? data['result'] ?? [];
      } else {
        filmList = [];
      }

      return filmList.map((json) => Film.fromJson(json)).toList();
    } else if (response.statusCode == 401) {
      throw Exception('Sesi habis, silakan login ulang');
    } else {
      throw Exception('Gagal memuat data film');
    }
  }

  /// Ambil detail satu film berdasarkan ID
  Future<Film> getFilmDetail(String token, int id) async {
    final url = Uri.parse('$baseUrl$filmsEndpoint/$id');

    final response = await http.get(
      url,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer $token',
      },
    );

    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);

      //  Sesuaikan: langsung object atau nested dalam 'data'
      if (data is Map<String, dynamic>) {
        final filmData = data['data'] ?? data;
        return Film.fromJson(filmData as Map<String, dynamic>);
      }

      throw Exception('Format data tidak valid');
    } else if (response.statusCode == 401) {
      throw Exception('Sesi habis, silakan login ulang');
    } else if (response.statusCode == 404) {
      throw Exception('Film tidak ditemukan');
    } else {
      throw Exception('Gagal memuat detail film');
    }
  }
}
