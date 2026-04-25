class Film {
  final int    id;
  final String title;
  final String director;
  final String genre;
  final int    releaseYear;
  final int    duration;
  final double rating;
  final String posterUrl;

  const Film({
    required this.id,
    required this.title,
    required this.director,
    required this.genre,
    required this.releaseYear,
    required this.duration,
    required this.rating,
    required this.posterUrl,
  });

  factory Film.fromJson(Map<String, dynamic> j) => Film(
    id:          j['id']          as int,
    title:       j['title']       as String,
    director:    j['director']    as String? ?? 'Unknown',
    genre:       j['genre']       as String? ?? '-',
    releaseYear: j['releaseYear'] as int?    ?? 0,
    duration:    j['duration']    as int?    ?? 0,
    rating:      (j['rating'] as num).toDouble(),
    posterUrl:   j['posterUrl']   as String? ?? '',
  );
}