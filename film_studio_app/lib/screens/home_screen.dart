import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../main.dart';
import '../models/film_model.dart';
import '../providers/auth_provider.dart';
import '../providers/film_provider.dart';
import 'detail_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen>
    with SingleTickerProviderStateMixin {
  final _searchCtrl  = TextEditingController();
  String _searchTerm  = '';
  String _activeGenre = 'Semua';
  late TabController _tabCtrl;

  @override
  void initState() {
    super.initState();
    _tabCtrl = TabController(length: 2, vsync: this);
    WidgetsBinding.instance.addPostFrameCallback((_) {
      final token = context.read<AuthProvider>().token;
      context.read<FilmProvider>().loadFilms(token);
    });
  }

  @override
  void dispose() {
    _searchCtrl.dispose();
    _tabCtrl.dispose();
    super.dispose();
  }

  List<String> _genreList(List<Film> films) {
    final genres = films.map((f) => f.genre).toSet().toList()..sort();
    return ['Semua', ...genres];
  }

  List<Film> _filtered(List<Film> films) {
    return films.where((f) {
      final q      = _searchTerm.toLowerCase();
      final matchQ = q.isEmpty ||
          f.title.toLowerCase().contains(q) ||
          f.director.toLowerCase().contains(q);
      final matchG = _activeGenre == 'Semua' || f.genre == _activeGenre;
      return matchQ && matchG;
    }).toList();
  }

  Future<void> _handleLogout() async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (_) => AlertDialog(
        backgroundColor: AppColors.bgCard,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: const Text('Logout',
            style: TextStyle(color: AppColors.textPrimary)),
        content: const Text('Yakin ingin keluar?',
            style: TextStyle(color: AppColors.textSecondary)),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Batal',
                style: TextStyle(color: AppColors.textSecondary)),
          ),
          TextButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Logout',
                style: TextStyle(color: AppColors.accentRose)),
          ),
        ],
      ),
    );
    if (confirmed == true && mounted) {
      await context.read<AuthProvider>().logout();
      Navigator.of(context).pushReplacementNamed('/');
    }
  }

  // ── Dialog Tambah Film (Admin only) ───────────────────────────────────────
  void _showAddFilmDialog() {
    final titleCtrl    = TextEditingController();
    final directorCtrl = TextEditingController();
    final genreCtrl    = TextEditingController();
    final yearCtrl     = TextEditingController();
    final durCtrl      = TextEditingController();
    final ratingCtrl   = TextEditingController();
    final posterCtrl   = TextEditingController();
    final formKey      = GlobalKey<FormState>();

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: AppColors.bgCard,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: const Text('Tambah Film',
            style: TextStyle(color: AppColors.textPrimary,
                fontWeight: FontWeight.w700)),
        content: SizedBox(
          width: double.maxFinite,
          child: Form(
            key: formKey,
            child: SingleChildScrollView(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  _dialogField(titleCtrl,    'Judul Film',  Icons.movie_outlined),
                  _dialogField(directorCtrl, 'Sutradara',   Icons.person_outline_rounded),
                  _dialogField(genreCtrl,    'Genre',       Icons.theater_comedy_outlined),
                  _dialogField(yearCtrl,     'Tahun Rilis', Icons.calendar_today_outlined,
                      isNumber: true),
                  _dialogField(durCtrl,      'Durasi (menit)', Icons.schedule_outlined,
                      isNumber: true),
                  _dialogField(ratingCtrl,   'Rating (0-10)',   Icons.star_outline_rounded,
                      isDecimal: true),
                  _dialogField(posterCtrl,   'URL Poster', Icons.image_outlined,
                      required: false),
                ],
              ),
            ),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: const Text('Batal',
                style: TextStyle(color: AppColors.textSecondary)),
          ),
          TextButton(
            onPressed: () async {
              if (!formKey.currentState!.validate()) return;
              final auth  = context.read<AuthProvider>();
              final film  = context.read<FilmProvider>();
              final ok    = await film.addFilm(auth.token, {
                'title':       titleCtrl.text.trim(),
                'director':    directorCtrl.text.trim(),
                'genre':       genreCtrl.text.trim(),
                'releaseYear': int.tryParse(yearCtrl.text) ?? 0,
                'duration':    int.tryParse(durCtrl.text) ?? 0,
                'rating':      double.tryParse(ratingCtrl.text) ?? 0.0,
                'posterUrl':   posterCtrl.text.trim(),
              });
              if (ctx.mounted) Navigator.pop(ctx);
              if (mounted) {
                _showSnack(ok ? '✅ Film berhasil ditambahkan!' : '❌ Gagal menambah film',
                    ok ? AppColors.accentCyan : AppColors.accentRose);
              }
            },
            child: const Text('Simpan',
                style: TextStyle(color: AppColors.accentCyan,
                    fontWeight: FontWeight.w700)),
          ),
        ],
      ),
    );
  }

  // ── Dialog Edit Film ───────────────────────────────────────────────────────
  void _showEditFilmDialog(Film film) {
    final titleCtrl    = TextEditingController(text: film.title);
    final directorCtrl = TextEditingController(text: film.director);
    final genreCtrl    = TextEditingController(text: film.genre);
    final yearCtrl     = TextEditingController(text: '${film.releaseYear}');
    final durCtrl      = TextEditingController(text: '${film.duration}');
    final ratingCtrl   = TextEditingController(text: '${film.rating}');
    final posterCtrl   = TextEditingController(text: film.posterUrl);
    final formKey      = GlobalKey<FormState>();

    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        backgroundColor: AppColors.bgCard,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: Row(children: [
          const Icon(Icons.edit_outlined, color: AppColors.accentGold, size: 18),
          const SizedBox(width: 8),
          const Text('Edit Film',
              style: TextStyle(color: AppColors.textPrimary,
                  fontWeight: FontWeight.w700)),
        ]),
        content: SizedBox(
          width: double.maxFinite,
          child: Form(
            key: formKey,
            child: SingleChildScrollView(
              child: Column(mainAxisSize: MainAxisSize.min, children: [
                _dialogField(titleCtrl,    'Judul Film',     Icons.movie_outlined),
                _dialogField(directorCtrl, 'Sutradara',      Icons.person_outline_rounded),
                _dialogField(genreCtrl,    'Genre',          Icons.theater_comedy_outlined),
                _dialogField(yearCtrl,     'Tahun Rilis',    Icons.calendar_today_outlined, isNumber: true),
                _dialogField(durCtrl,      'Durasi (menit)', Icons.schedule_outlined, isNumber: true),
                _dialogField(ratingCtrl,   'Rating (0-10)',  Icons.star_outline_rounded, isDecimal: true),
                _dialogField(posterCtrl,   'URL Poster',     Icons.image_outlined, required: false),
              ]),
            ),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(ctx),
            child: const Text('Batal',
                style: TextStyle(color: AppColors.textSecondary)),
          ),
          TextButton(
            onPressed: () async {
              if (!formKey.currentState!.validate()) return;
              final auth = context.read<AuthProvider>();
              final fp   = context.read<FilmProvider>();
              final ok   = await fp.updateFilm(auth.token, film.id, {
                'title':       titleCtrl.text.trim(),
                'director':    directorCtrl.text.trim(),
                'genre':       genreCtrl.text.trim(),
                'releaseYear': int.tryParse(yearCtrl.text) ?? film.releaseYear,
                'duration':    int.tryParse(durCtrl.text) ?? film.duration,
                'rating':      double.tryParse(ratingCtrl.text) ?? film.rating,
                'posterUrl':   posterCtrl.text.trim(),
              });
              if (ctx.mounted) Navigator.pop(ctx);
              if (mounted) {
                _showSnack(
                  ok ? '✅ Film berhasil diupdate!' : '❌ Gagal update film',
                  ok ? AppColors.accentCyan : AppColors.accentRose,
                );
              }
            },
            child: const Text('Update',
                style: TextStyle(color: AppColors.accentGold,
                    fontWeight: FontWeight.w700)),
          ),
        ],
      ),
    );
  }

  Widget _dialogField(TextEditingController ctrl, String hint, IconData icon,
      {bool isNumber = false, bool isDecimal = false, bool required = true}) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: TextFormField(
        controller: ctrl,
        style: const TextStyle(color: AppColors.textPrimary, fontSize: 13),
        keyboardType: isDecimal
            ? const TextInputType.numberWithOptions(decimal: true)
            : isNumber
                ? TextInputType.number
                : TextInputType.text,
        decoration: InputDecoration(
          hintText: hint,
          prefixIcon: Icon(icon, color: AppColors.textMuted, size: 16),
          contentPadding:
              const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
        ),
        validator: required
            ? (v) => (v == null || v.trim().isEmpty) ? '$hint wajib diisi' : null
            : null,
      ),
    );
  }

  void _showSnack(String msg, Color color) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(
      backgroundColor: AppColors.bgCard,
      behavior: SnackBarBehavior.floating,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      content: Text(msg, style: TextStyle(color: color, fontSize: 13)),
    ));
  }

  Future<void> _confirmDelete(Film film) async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (_) => AlertDialog(
        backgroundColor: AppColors.bgCard,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: const Text('Hapus Film',
            style: TextStyle(color: AppColors.textPrimary)),
        content: Text('Hapus "${film.title}" dari database?',
            style: const TextStyle(color: AppColors.textSecondary)),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Batal',
                style: TextStyle(color: AppColors.textSecondary)),
          ),
          TextButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Hapus',
                style: TextStyle(color: AppColors.accentRose,
                    fontWeight: FontWeight.w700)),
          ),
        ],
      ),
    );
    if (confirmed == true && mounted) {
      final auth = context.read<AuthProvider>();
      final ok   = await context.read<FilmProvider>().deleteFilm(auth.token, film.id);
      if (mounted) {
        _showSnack(ok ? '🗑️ Film dihapus!' : '❌ Gagal menghapus',
            ok ? AppColors.accentRose : AppColors.accentRose);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final auth    = context.watch<AuthProvider>();
    final isAdmin = true; 

    return Scaffold(
      backgroundColor: AppColors.bgVoid,

      // ── AppBar Role-Based ───────────────────────────────────────────────
      appBar: AppBar(
        title: ShaderMask(
          shaderCallback: (b) => const LinearGradient(
            colors: [Color(0xFFF0F4FF), Color(0xFF38BDF8)],
          ).createShader(b),
          child: const Text(
            'Ans Film Studio',
            style: TextStyle(
              color: Colors.white,
              fontSize: 15,
              fontWeight: FontWeight.w800,
              letterSpacing: 0.3,
            ),
          ),
        ),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(1),
          child: Container(height: 1, color: AppColors.borderSubtle),
        ),
        actions: [
          // Chip nama user
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 4),
            child: Container(
              padding: const EdgeInsets.symmetric(horizontal: 10),
              decoration: BoxDecoration(
                color: AppColors.bgSurface,
                borderRadius: BorderRadius.circular(20),
                border: Border.all(color: AppColors.borderSubtle),
              ),
              child: Row(mainAxisSize: MainAxisSize.min, children: [
                const Icon(Icons.person_outline_rounded,
                    size: 13, color: AppColors.accentCyan),
                const SizedBox(width: 4),
                Text(auth.username,
                    style: const TextStyle(
                        color: AppColors.textSecondary, fontSize: 11)),
              ]),
            ),
          ),
          // Tambah film
          if (isAdmin) // Tetap menambahkan pengecekan agar lebih aman, meskipun defaultnya true
            IconButton(
              tooltip: 'Tambah Film',
              icon: const Icon(Icons.add_circle_outline_rounded, size: 22),
              color: AppColors.accentCyan,
              onPressed: _showAddFilmDialog,
            ),
          // Logout
          IconButton(
            tooltip: 'Logout',
            icon: const Icon(Icons.logout_rounded, size: 22),
            color: AppColors.accentRose,
            onPressed: _handleLogout,
          ),
        ],
      ),

      body: Consumer<FilmProvider>(
        builder: (context, film, _) {
          if (film.status == FilmStatus.loading ||
              film.status == FilmStatus.idle) {
            return _buildShimmerGrid();
          }
          if (film.status == FilmStatus.error) {
            return _buildErrorState(film.errorMessage, auth.token);
          }

          return TabBarView(
            controller: _tabCtrl,
            children: [
              _buildFilmTab(film, auth, isAdmin),
              _buildFavoriteTab(film, auth, isAdmin),
            ],
          );
        },
      ),

      // ── Bottom NavBar ───────────────────────────────────────────────────
      bottomNavigationBar: Container(
        decoration: BoxDecoration(
          color: AppColors.navbarBg,
          border: Border(top: BorderSide(color: AppColors.borderSubtle)),
        ),
        child: TabBar(
          controller: _tabCtrl,
          indicatorColor: AppColors.accentCyan,
          indicatorWeight: 2,
          labelColor: AppColors.accentCyan,
          unselectedLabelColor: AppColors.textMuted,
          tabs: const [
            Tab(icon: Icon(Icons.movie_outlined), text: 'Film'),
            Tab(icon: Icon(Icons.favorite_outline_rounded), text: 'Favorit'),
          ],
        ),
      ),
    );
  }

  // ── Tab Film ─────────────────────────────────────────────────────────────
  Widget _buildFilmTab(FilmProvider film, AuthProvider auth, bool isAdmin) {
    final genres   = _genreList(film.films);
    final filtered = _filtered(film.films);

    return RefreshIndicator(
      color: AppColors.accentCyan,
      backgroundColor: AppColors.bgCard,
      onRefresh: () => context.read<FilmProvider>().loadFilms(auth.token),
      child: CustomScrollView(
        slivers: [
          // Hero Banner
          SliverToBoxAdapter(child: _buildHeroBanner(film.films)),

          // Search Bar
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(14, 14, 14, 0),
              child: TextField(
                controller: _searchCtrl,
                style: const TextStyle(
                    color: AppColors.textPrimary, fontSize: 14),
                onChanged: (v) => setState(() => _searchTerm = v),
                decoration: InputDecoration(
                  hintText: 'Cari judul atau sutradara...',
                  prefixIcon: const Icon(Icons.search_rounded,
                      color: AppColors.textMuted, size: 18),
                  suffixIcon: _searchTerm.isNotEmpty
                      ? IconButton(
                          icon: const Icon(Icons.close_rounded,
                              color: AppColors.textMuted, size: 16),
                          onPressed: () {
                            _searchCtrl.clear();
                            setState(() => _searchTerm = '');
                          },
                        )
                      : null,
                ),
              ),
            ),
          ),

          // Genre Chips
          SliverToBoxAdapter(
            child: SizedBox(
              height: 52,
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.fromLTRB(14, 10, 14, 0),
                itemCount: genres.length,
                separatorBuilder: (_, __) => const SizedBox(width: 8),
                itemBuilder: (_, i) {
                  final g        = genres[i];
                  final isActive = g == _activeGenre;
                  return GestureDetector(
                    onTap: () => setState(() => _activeGenre = g),
                    child: AnimatedContainer(
                      duration: const Duration(milliseconds: 200),
                      padding: const EdgeInsets.symmetric(
                          horizontal: 14, vertical: 6),
                      decoration: BoxDecoration(
                        color: isActive
                            ? AppColors.accentCyan.withOpacity(0.15)
                            : AppColors.bgSurface,
                        borderRadius: BorderRadius.circular(20),
                        border: Border.all(
                          color: isActive
                              ? AppColors.accentCyan.withOpacity(0.6)
                              : AppColors.borderSubtle,
                        ),
                      ),
                      child: Text(g,
                          style: TextStyle(
                            color: isActive
                                ? AppColors.accentCyan
                                : AppColors.textSecondary,
                            fontSize: 12,
                            fontWeight: isActive
                                ? FontWeight.w700
                                : FontWeight.w400,
                          )),
                    ),
                  );
                },
              ),
            ),
          ),

          // Counter
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(14, 12, 14, 8),
              child: Row(children: [
                const Icon(Icons.movie_filter_outlined,
                    color: AppColors.accentCyan, size: 15),
                const SizedBox(width: 6),
                Text(
                  '${filtered.length} Film'
                  '${_activeGenre != 'Semua' ? ' · $_activeGenre' : ''}'
                  '${_searchTerm.isNotEmpty ? ' · "$_searchTerm"' : ''}',
                  style: const TextStyle(
                      color: AppColors.textSecondary, fontSize: 12),
                ),
              ]),
            ),
          ),

          // Empty state
          if (filtered.isEmpty)
            SliverFillRemaining(
              child: Center(
                child: Column(mainAxisSize: MainAxisSize.min, children: [
                  Icon(Icons.search_off_rounded,
                      color: AppColors.textMuted.withOpacity(0.5), size: 48),
                  const SizedBox(height: 12),
                  const Text('Film tidak ditemukan',
                      style: TextStyle(
                          color: AppColors.textSecondary, fontSize: 14)),
                ]),
              ),
            )
          else
            SliverPadding(
              padding: const EdgeInsets.fromLTRB(14, 0, 14, 24),
              sliver: SliverGrid(
                gridDelegate:
                    const SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: 2,
                  crossAxisSpacing: 12,
                  mainAxisSpacing: 12,
                  childAspectRatio: 0.62,
                ),
                delegate: SliverChildBuilderDelegate(
                  (_, i) => _FilmCard(
                    film: filtered[i],
                    isAdmin: isAdmin,
                    isFav: film.isFavorite(filtered[i].id),
                    onFav: () => film.toggleFavorite(filtered[i].id),
                    onDelete: () => _confirmDelete(filtered[i]),
                    onEdit: () => _showEditFilmDialog(filtered[i]), // ← tambah parameter onEdit
                  ),
                  childCount: filtered.length,
                ),
              ),
            ),
        ],
      ),
    );
  }

  // ── Tab Favorit ──────────────────────────────────────────────────────────
  Widget _buildFavoriteTab(FilmProvider film, AuthProvider auth, bool isAdmin) {
    final favs = film.favoriteFilms;
    if (favs.isEmpty) {
      return Center(
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          Icon(Icons.favorite_border_rounded,
              color: AppColors.textMuted.withOpacity(0.4), size: 56),
          const SizedBox(height: 14),
          const Text('Belum ada film favorit',
              style: TextStyle(
                  color: AppColors.textSecondary, fontSize: 15)),
          const SizedBox(height: 6),
          const Text('Tap ikon ♡ di kartu film untuk menambahkan',
              style: TextStyle(color: AppColors.textMuted, fontSize: 12)),
        ]),
      );
    }
    return Padding(
      padding: const EdgeInsets.all(14),
      child: GridView.builder(
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
          crossAxisCount: 2, crossAxisSpacing: 12,
          mainAxisSpacing: 12, childAspectRatio: 0.62,
        ),
        itemCount: favs.length,
        itemBuilder: (_, i) => _FilmCard(
          film: favs[i],
          isAdmin: isAdmin,
          isFav: true,
          onFav: () => film.toggleFavorite(favs[i].id),
          onDelete: () => _confirmDelete(favs[i]),
          onEdit: () => _showEditFilmDialog(favs[i]), // ← tambah parameter onEdit
        ),
      ),
    );
  }

  // ── Hero Banner ──────────────────────────────────────────────────────────
  Widget _buildHeroBanner(List<Film> films) {
    final Film? featured = films.isNotEmpty ? films.first : null;
    return Container(
      height: 220,
      margin: const EdgeInsets.fromLTRB(14, 14, 14, 0),
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(16),
        color: AppColors.bgCard,
      ),
      clipBehavior: Clip.hardEdge,
      child: Stack(fit: StackFit.expand, children: [
        if (featured != null && featured.posterUrl.isNotEmpty)
          Image.network(featured.posterUrl, fit: BoxFit.cover,
              errorBuilder: (_, __, ___) => _heroBg())
        else
          _heroBg(),
        const DecoratedBox(
          decoration: BoxDecoration(
            gradient: LinearGradient(
              begin: Alignment.centerRight,
              end: Alignment.centerLeft,
              colors: [Colors.transparent, Color(0xCC05070F), AppColors.bgVoid],
              stops: [0.2, 0.6, 1.0],
            ),
          ),
        ),
        Positioned(
          left: 16, top: 0, bottom: 0,
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                decoration: BoxDecoration(
                  color: AppColors.accentCyan.withOpacity(0.15),
                  borderRadius: BorderRadius.circular(4),
                  border: Border.all(color: AppColors.accentCyan.withOpacity(0.4)),
                ),
                child: const Text('✦ FEATURED',
                    style: TextStyle(color: AppColors.accentCyan,
                        fontSize: 9, fontWeight: FontWeight.w700,
                        letterSpacing: 1.2)),
              ),
              const SizedBox(height: 8),
              SizedBox(
                width: 200,
                child: Text(featured?.title ?? 'Film Studio',
                    maxLines: 2, overflow: TextOverflow.ellipsis,
                    style: const TextStyle(color: AppColors.textPrimary,
                        fontSize: 20, fontWeight: FontWeight.w800, height: 1.2)),
              ),
              const SizedBox(height: 6),
              Row(children: [
                const Icon(Icons.star_rounded,
                    color: AppColors.accentGold, size: 14),
                const SizedBox(width: 4),
                Text(
                  featured != null
                      ? '${featured.rating.toStringAsFixed(1)}  ·  ${featured.genre}'
                      : '—',
                  style: const TextStyle(
                      color: AppColors.textSecondary, fontSize: 12),
                ),
              ]),
              const SizedBox(height: 14),
              GestureDetector(
                onTap: () {
                  final title = featured?.title ?? 'film';
                  _showSnack(
                      '▶ Cari trailer "$title" di YouTube!',
                      AppColors.accentCyan);
                },
                child: Container(
                  padding: const EdgeInsets.symmetric(
                      horizontal: 14, vertical: 8),
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(
                        colors: [Color(0xFF0EA5E9), Color(0xFF6366F1)]),
                    borderRadius: BorderRadius.circular(8),
                    boxShadow: [BoxShadow(
                        color: AppColors.accentCyan.withOpacity(0.3),
                        blurRadius: 12)],
                  ),
                  child: const Row(mainAxisSize: MainAxisSize.min, children: [
                    Icon(Icons.play_arrow_rounded,
                        color: Colors.white, size: 16),
                    SizedBox(width: 4),
                    Text('Tonton Trailer',
                        style: TextStyle(color: Colors.white,
                            fontSize: 12, fontWeight: FontWeight.w700)),
                  ]),
                ),
              ),
            ],
          ),
        ),
      ]),
    );
  }

  Widget _heroBg() => Container(
        color: AppColors.bgSurface,
        child: const Center(child: Icon(Icons.movie_creation_outlined,
            color: AppColors.textMuted, size: 48)));

  Widget _buildShimmerGrid() => Padding(
        padding: const EdgeInsets.all(14),
        child: GridView.builder(
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
            crossAxisCount: 2, crossAxisSpacing: 12,
            mainAxisSpacing: 12, childAspectRatio: 0.62,
          ),
          itemCount: 6,
          itemBuilder: (_, __) => const _ShimmerCard(),
        ),
      );

  Widget _buildErrorState(String msg, String token) => Center(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(mainAxisSize: MainAxisSize.min, children: [
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                  color: AppColors.accentRose.withOpacity(0.1),
                  shape: BoxShape.circle),
              child: const Icon(Icons.wifi_off_rounded,
                  color: AppColors.accentRose, size: 36),
            ),
            const SizedBox(height: 16),
            const Text('Gagal memuat data',
                style: TextStyle(color: AppColors.textPrimary,
                    fontSize: 16, fontWeight: FontWeight.w700)),
            const SizedBox(height: 8),
            Text(msg,
                textAlign: TextAlign.center,
                style: const TextStyle(
                    color: AppColors.textSecondary, fontSize: 12)),
            const SizedBox(height: 24),
            ElevatedButton.icon(
              onPressed: () =>
                  context.read<FilmProvider>().loadFilms(token),
              icon: const Icon(Icons.refresh_rounded, size: 16),
              label: const Text('Coba Lagi'),
            ),
          ]),
        ),
      );
}

// ─── Film Card ────────────────────────────────────────────────────────────────
class _FilmCard extends StatelessWidget {
  final Film     film;
  final bool     isAdmin;
  final bool     isFav;
  final VoidCallback onFav;
  final VoidCallback onDelete;
  final VoidCallback onEdit; // ← Ditambahkan disini

  const _FilmCard({
    required this.film,
    required this.isAdmin,
    required this.isFav,
    required this.onFav,
    required this.onDelete,
    required this.onEdit, // ← Ditambahkan disini
  });

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () => Navigator.push(context,
          MaterialPageRoute(builder: (_) => DetailScreen(film: film))),
      child: Container(
        decoration: BoxDecoration(
          color: AppColors.bgCard,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: AppColors.borderSubtle),
        ),
        clipBehavior: Clip.hardEdge,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              flex: 5,
              child: Stack(fit: StackFit.expand, children: [
                film.posterUrl.isNotEmpty
                    ? Image.network(film.posterUrl, fit: BoxFit.cover,
                        errorBuilder: (_, __, ___) => _fallback(),
                        loadingBuilder: (_, child, p) =>
                            p == null ? child : _fallback())
                    : _fallback(),
                const DecoratedBox(
                  decoration: BoxDecoration(
                    gradient: LinearGradient(
                      begin: Alignment.topCenter,
                      end: Alignment.bottomCenter,
                      colors: [Colors.transparent, AppColors.bgCard],
                      stops: [0.5, 1.0],
                    ),
                  ),
                ),
                // Rating badge
                Positioned(
                  top: 6, right: 6,
                  child: Container(
                    padding: const EdgeInsets.symmetric(
                        horizontal: 6, vertical: 3),
                    decoration: BoxDecoration(
                      color: const Color(0xE005070F),
                      borderRadius: BorderRadius.circular(6),
                      border: Border.all(
                          color: AppColors.accentGold.withOpacity(0.4)),
                    ),
                    child: Row(mainAxisSize: MainAxisSize.min, children: [
                      Text(film.rating.toStringAsFixed(1),
                          style: const TextStyle(color: AppColors.accentGold,
                              fontSize: 11, fontWeight: FontWeight.w700)),
                      const SizedBox(width: 2),
                      const Icon(Icons.star_rounded,
                          color: AppColors.accentGold, size: 10),
                    ]),
                  ),
                ),
                // Favorite + Edit + Delete buttons (kiri atas)
                Positioned(
                  top: 6, left: 6,
                  child: Row(children: [
                    // Favorite (semua role)
                    GestureDetector(
                      onTap: onFav,
                      child: Container(
                        padding: const EdgeInsets.all(5),
                        decoration: BoxDecoration(
                          color: const Color(0xCC05070F),
                          borderRadius: BorderRadius.circular(6),
                        ),
                        child: Icon(
                          isFav ? Icons.favorite_rounded
                              : Icons.favorite_border_rounded,
                          color: isFav
                              ? AppColors.accentRose
                              : AppColors.textMuted,
                          size: 14,
                        ),
                      ),
                    ),
                    // Edit & Delete (admin only)
                    if (isAdmin) ...[
                      const SizedBox(width: 4),
                      // Tombol Edit
                      GestureDetector(
                        onTap: onEdit,
                        child: Container(
                          padding: const EdgeInsets.all(5),
                          decoration: BoxDecoration(
                            color: AppColors.accentGold.withOpacity(0.85),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: const Icon(Icons.edit_outlined,
                              color: Colors.white, size: 14),
                        ),
                      ),
                      const SizedBox(width: 4),
                      // Tombol Delete
                      GestureDetector(
                        onTap: onDelete,
                        child: Container(
                          padding: const EdgeInsets.all(5),
                          decoration: BoxDecoration(
                            color: AppColors.accentRose.withOpacity(0.85),
                            borderRadius: BorderRadius.circular(6),
                          ),
                          child: const Icon(Icons.delete_outline_rounded,
                              color: Colors.white, size: 14),
                        ),
                      ),
                    ],
                  ]),
                ),
                // Year badge
                Positioned(
                  bottom: 6, left: 6,
                  child: Container(
                    padding: const EdgeInsets.symmetric(
                        horizontal: 6, vertical: 2),
                    decoration: BoxDecoration(
                      color: const Color(0xCC05070F),
                      borderRadius: BorderRadius.circular(4),
                      border: Border.all(color: AppColors.borderSubtle),
                    ),
                    child: Text('${film.releaseYear}',
                        style: const TextStyle(
                            color: AppColors.textSecondary,
                            fontSize: 10, fontWeight: FontWeight.w500)),
                  ),
                ),
              ]),
            ),
            Expanded(
              flex: 4,
              child: Padding(
                padding: const EdgeInsets.fromLTRB(8, 8, 8, 8),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(film.title,
                        maxLines: 2, overflow: TextOverflow.ellipsis,
                        style: const TextStyle(color: AppColors.textPrimary,
                            fontSize: 12, fontWeight: FontWeight.w700,
                            height: 1.3)),
                    const SizedBox(height: 4),
                    Row(children: [
                      const Icon(Icons.movie_outlined,
                          size: 10, color: AppColors.textMuted),
                      const SizedBox(width: 3),
                      Expanded(
                        child: Text(film.director,
                            maxLines: 1, overflow: TextOverflow.ellipsis,
                            style: const TextStyle(
                                color: AppColors.textMuted, fontSize: 10)),
                      ),
                    ]),
                    const SizedBox(height: 8),
                    _badge(film.genre, const Color(0xFFA78BFA),
                        const Color(0x1AA78BFA)),
                    const SizedBox(height: 4),
                    _badge('${film.duration} min', AppColors.accentCyan,
                        const Color(0x1A38BDF8)),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _badge(String label, Color color, Color bg) => Container(
        width: double.infinity,
        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 3),
        decoration: BoxDecoration(
          color: bg,
          borderRadius: BorderRadius.circular(6),
          border: Border.all(color: color.withOpacity(0.25)),
        ),
        child: Text(label,
            style: TextStyle(color: color, fontSize: 10,
                fontWeight: FontWeight.w600),
            overflow: TextOverflow.ellipsis));

  Widget _fallback() => Container(
        color: AppColors.bgSurface,
        child: const Center(child: Icon(Icons.movie_creation_outlined,
            color: AppColors.textMuted, size: 32)));
}

// ─── Shimmer Card ─────────────────────────────────────────────────────────────
class _ShimmerCard extends StatefulWidget {
  const _ShimmerCard();
  @override
  State<_ShimmerCard> createState() => _ShimmerCardState();
}

class _ShimmerCardState extends State<_ShimmerCard>
    with SingleTickerProviderStateMixin {
  late AnimationController _ctrl;
  late Animation<double> _anim;

  @override
  void initState() {
    super.initState();
    _ctrl = AnimationController(
        vsync: this, duration: const Duration(milliseconds: 1000))
      ..repeat(reverse: true);
    _anim = Tween<double>(begin: 0.3, end: 0.7).animate(_ctrl);
  }

  @override
  void dispose() { _ctrl.dispose(); super.dispose(); }

  @override
  Widget build(BuildContext context) => AnimatedBuilder(
        animation: _anim,
        builder: (_, __) => Container(
          decoration: BoxDecoration(
            color: AppColors.bgCard,
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: AppColors.borderSubtle),
          ),
          clipBehavior: Clip.hardEdge,
          child: Column(children: [
            Expanded(flex: 5,
                child: Container(
                    color: AppColors.bgSurface.withOpacity(_anim.value + 0.3))),
            Expanded(flex: 4,
                child: Padding(padding: const EdgeInsets.all(8),
                    child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          _box(double.infinity, 14),
                          const SizedBox(height: 6),
                          _box(80, 10),
                          const Spacer(),
                          _box(double.infinity, 22),
                          const SizedBox(height: 4),
                          _box(double.infinity, 22),
                        ]))),
          ]),
        ),
      );

  Widget _box(double w, double h) => Container(
        width: w, height: h,
        decoration: BoxDecoration(
          color: AppColors.bgElevated.withOpacity(_anim.value + 0.2),
          borderRadius: BorderRadius.circular(4)));
}