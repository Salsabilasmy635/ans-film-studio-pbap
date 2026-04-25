import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/film_model.dart';

class FilmService {
  static const String _baseUrl = 'http://192.168.100.5:3000';

  Future<List<Film>> fetchFilms(String token) async {
    final res = await http.get(
      Uri.parse('$_baseUrl/api/films'),
      headers: {'Authorization': 'Bearer $token'},
    ).timeout(const Duration(seconds: 10));
    if (res.statusCode == 200) {
      final List<dynamic> data = jsonDecode(res.body);
      return data.map((e) => Film.fromJson(e)).toList();
    }
    throw Exception('Gagal memuat film (${res.statusCode})');
  }

  Future<Film> addFilm(String token, Map<String, dynamic> data) async {
    final res = await http.post(
      Uri.parse('$_baseUrl/api/films'),
      headers: {'Content-Type': 'application/json', 'Authorization': 'Bearer $token'},
      body: jsonEncode(data),
    ).timeout(const Duration(seconds: 10));
    if (res.statusCode == 201 || res.statusCode == 200) {
      final body = jsonDecode(res.body);
      return Film.fromJson(body['data'] ?? body);
    }
    throw Exception('Gagal menambah film');
  }

  Future<Film> updateFilm(String token, int id, Map<String, dynamic> data) async {
    final res = await http.put(
      Uri.parse('$_baseUrl/api/films/$id'),
      headers: {'Content-Type': 'application/json', 'Authorization': 'Bearer $token'},
      body: jsonEncode(data),
    ).timeout(const Duration(seconds: 10));
    if (res.statusCode == 200) {
      final body = jsonDecode(res.body);
      return Film.fromJson(body['data'] ?? body);
    }
    throw Exception('Gagal mengupdate film');
  }

  Future<void> deleteFilm(String token, int id) async {
    final res = await http.delete(
      Uri.parse('$_baseUrl/api/films/$id'),
      headers: {'Authorization': 'Bearer $token'},
    ).timeout(const Duration(seconds: 10));
    if (res.statusCode != 200 && res.statusCode != 204) {
      throw Exception('Gagal menghapus film (${res.statusCode})');
    }
  }
}