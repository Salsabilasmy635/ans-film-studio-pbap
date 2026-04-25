class Film {
  final int id;
  final String title;
  final String? genre;
  final int? year;
  final String? director;
  final String? synopsis;
  final String? posterUrl;
  final double? rating;
  final int? duration; // dalam menit

  Film({
    required this.id,
    required this.title,
    this.genre,
    this.year,
    this.director,
    this.synopsis,
    this.posterUrl,
    this.rating,
    this.duration,
  });

  
  factory Film.fromJson(Map<String, dynamic> json) {
    return Film(
      id: json['id'] ?? 0,
      title: json['title'] ?? json['name'] ?? 'Unknown',
      genre: json['genre'],
      year: json['year'] ?? json['release_year'],
      director: json['director'],
      synopsis: json['synopsis'] ?? json['description'] ?? json['overview'],
      posterUrl: json['poster_url'] ?? json['poster'] ?? json['image'],
      rating: json['rating'] != null
          ? double.tryParse(json['rating'].toString())
          : null,
      duration: json['duration'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'genre': genre,
      'year': year,
      'director': director,
      'synopsis': synopsis,
      'poster_url': posterUrl,
      'rating': rating,
      'duration': duration,
    };
  }
}
