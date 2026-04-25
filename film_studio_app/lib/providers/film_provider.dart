import 'package:flutter/foundation.dart';
import '../models/film_model.dart';
import '../services/film_service.dart';

enum FilmStatus { idle, loading, success, error }

class FilmProvider extends ChangeNotifier {
  FilmStatus _status       = FilmStatus.idle;
  List<Film> _films        = [];
  Set<int>   _favoriteIds  = {};
  String     _errorMessage = '';

  FilmStatus get status       => _status;
  List<Film> get films        => _films;
  String     get errorMessage => _errorMessage;
  Set<int>   get favoriteIds  => _favoriteIds;

  List<Film> get favoriteFilms =>
      _films.where((f) => _favoriteIds.contains(f.id)).toList();

  final _service = FilmService();

  Future<void> loadFilms(String token) async {
    _status = FilmStatus.loading;
    _errorMessage = '';
    notifyListeners();
    try {
      _films  = await _service.fetchFilms(token);
      _status = FilmStatus.success;
    } on Exception catch (e) {
      _status       = FilmStatus.error;
      _errorMessage = e.toString().replaceFirst('Exception: ', '');
    }
    notifyListeners();
  }

  Future<bool> deleteFilm(String token, int id) async {
    try {
      await _service.deleteFilm(token, id);
      _films.removeWhere((f) => f.id == id);
      _favoriteIds.remove(id);
      notifyListeners();
      return true;
    } on Exception {
      return false;
    }
  }

  Future<bool> addFilm(String token, Map<String, dynamic> data) async {
    try {
      final newFilm = await _service.addFilm(token, data);
      _films.insert(0, newFilm);
      notifyListeners();
      return true;
    } on Exception {
      return false;
    }
  }

  Future<bool> updateFilm(String token, int id, Map<String, dynamic> data) async {
    try {
      final updated = await _service.updateFilm(token, id, data);
      final idx = _films.indexWhere((f) => f.id == id);
      if (idx != -1) {
        _films[idx] = updated;
        notifyListeners();
      }
      return true;
    } on Exception {
      return false;
    }
  }

  void toggleFavorite(int filmId) {
    if (_favoriteIds.contains(filmId)) {
      _favoriteIds.remove(filmId);
    } else {
      _favoriteIds.add(filmId);
    }
    notifyListeners();
  }

  bool isFavorite(int filmId) => _favoriteIds.contains(filmId);
}