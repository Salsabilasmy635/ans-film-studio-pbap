import 'package:flutter/material.dart';
import '../main.dart';
import '../models/film_model.dart';

class DetailScreen extends StatelessWidget {
  final Film film;
  const DetailScreen({super.key, required this.film});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bgVoid,
      body: CustomScrollView(
        slivers: [

          // ── Hero Poster + AppBar ──────────────────────────────────────────
          SliverAppBar(
            expandedHeight: 380,
            pinned: true,
            backgroundColor: AppColors.navbarBg,
            leading: Padding(
              padding: const EdgeInsets.all(8),
              child: CircleAvatar(
                backgroundColor: AppColors.bgCard.withOpacity(0.8),
                child: IconButton(
                  icon: const Icon(Icons.arrow_back_ios_new_rounded,
                      color: AppColors.textPrimary, size: 16),
                  onPressed: () => Navigator.pop(context),
                ),
              ),
            ),
            flexibleSpace: FlexibleSpaceBar(
              background: Stack(
                fit: StackFit.expand,
                children: [
                  // Poster
                  film.posterUrl.isNotEmpty
                      ? Image.network(
                          film.posterUrl,
                          fit: BoxFit.cover,
                          errorBuilder: (_, __, ___) => _posterFallback(),
                        )
                      : _posterFallback(),

                  // Gradient gelap dari bawah
                  const DecoratedBox(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        begin: Alignment.topCenter,
                        end: Alignment.bottomCenter,
                        colors: [
                          Colors.transparent,
                          Color(0x88000000),
                          AppColors.bgVoid,
                        ],
                        stops: [0.3, 0.7, 1.0],
                      ),
                    ),
                  ),

                  // Badge rating — kanan atas
                  Positioned(
                    top: 56, right: 16,
                    child: Container(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 10, vertical: 6),
                      decoration: BoxDecoration(
                        color: const Color(0xDD05070F),
                        borderRadius: BorderRadius.circular(10),
                        border: Border.all(
                            color: AppColors.accentGold.withOpacity(0.5)),
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Icon(Icons.star_rounded,
                              color: AppColors.accentGold, size: 16),
                          const SizedBox(width: 4),
                          Text(
                            film.rating.toStringAsFixed(1),
                            style: const TextStyle(
                              color: AppColors.accentGold,
                              fontSize: 15,
                              fontWeight: FontWeight.w800,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),

                  // Judul di atas gradient bawah
                  Positioned(
                    left: 16, right: 16, bottom: 20,
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        // Genre chip
                        Container(
                          padding: const EdgeInsets.symmetric(
                              horizontal: 10, vertical: 4),
                          decoration: BoxDecoration(
                            color: const Color(0x1AA78BFA),
                            borderRadius: BorderRadius.circular(20),
                            border: Border.all(
                                color: const Color(0xFFA78BFA)
                                    .withOpacity(0.3)),
                          ),
                          child: Text(
                            film.genre,
                            style: const TextStyle(
                              color: Color(0xFFA78BFA),
                              fontSize: 11,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                        ),
                        const SizedBox(height: 8),
                        Text(
                          film.title,
                          style: const TextStyle(
                            color: AppColors.textPrimary,
                            fontSize: 26,
                            fontWeight: FontWeight.w800,
                            height: 1.2,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          'Sutradara: ${film.director}',
                          style: const TextStyle(
                            color: AppColors.textSecondary,
                            fontSize: 13,
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),

          // ── Info Cards ────────────────────────────────────────────────────
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 32),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [

                  // Row 3 stat card
                  Row(children: [
                    _StatCard(
                      icon: Icons.calendar_today_outlined,
                      label: 'Tahun',
                      value: '${film.releaseYear}',
                      color: AppColors.accentCyan,
                    ),
                    const SizedBox(width: 10),
                    _StatCard(
                      icon: Icons.schedule_outlined,
                      label: 'Durasi',
                      value: '${film.duration} min',
                      color: AppColors.accentGold,
                    ),
                    const SizedBox(width: 10),
                    _StatCard(
                      icon: Icons.star_outline_rounded,
                      label: 'Rating',
                      value: film.rating.toStringAsFixed(1),
                      color: AppColors.accentRose,
                    ),
                  ]),

                  const SizedBox(height: 20),

                  // Divider
                  Container(
                    height: 1,
                    color: AppColors.borderSubtle,
                  ),
                  const SizedBox(height: 20),

                  // Info detail rows
                  _buildInfoSection(context),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildInfoSection(BuildContext context) {
    final items = [
      _InfoItem(
        icon: Icons.movie_creation_outlined,
        label: 'Judul',
        value: film.title,
        valueColor: AppColors.textPrimary,
      ),
      _InfoItem(
        icon: Icons.person_outline_rounded,
        label: 'Sutradara',
        value: film.director,
        valueColor: AppColors.accentCyan,
      ),
      _InfoItem(
        icon: Icons.theater_comedy_outlined,
        label: 'Genre',
        value: film.genre,
        valueColor: const Color(0xFFA78BFA),
      ),
      _InfoItem(
        icon: Icons.calendar_today_outlined,
        label: 'Tahun Rilis',
        value: '${film.releaseYear}',
        valueColor: AppColors.textPrimary,
      ),
      _InfoItem(
        icon: Icons.schedule_outlined,
        label: 'Durasi',
        value: '${film.duration} menit',
        valueColor: AppColors.textPrimary,
      ),
      _InfoItem(
        icon: Icons.star_rounded,
        label: 'Rating',
        value: film.rating.toStringAsFixed(1),
        valueColor: AppColors.accentGold,
      ),
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Informasi Film',
          style: TextStyle(
            color: AppColors.textPrimary,
            fontSize: 16,
            fontWeight: FontWeight.w700,
          ),
        ),
        const SizedBox(height: 14),
        Container(
          decoration: BoxDecoration(
            color: AppColors.bgCard,
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: AppColors.borderSubtle),
          ),
          child: Column(
            children: items.asMap().entries.map((entry) {
              final i    = entry.key;
              final item = entry.value;
              return Column(
                children: [
                  Padding(
                    padding: const EdgeInsets.symmetric(
                        horizontal: 16, vertical: 13),
                    child: Row(
                      children: [
                        Container(
                          width: 32, height: 32,
                          decoration: BoxDecoration(
                            color: item.valueColor.withOpacity(0.1),
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Icon(item.icon,
                              color: item.valueColor, size: 15),
                        ),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(item.label,
                                  style: const TextStyle(
                                      color: AppColors.textMuted,
                                      fontSize: 10)),
                              const SizedBox(height: 2),
                              Text(item.value,
                                  style: TextStyle(
                                      color: item.valueColor,
                                      fontSize: 13,
                                      fontWeight: FontWeight.w600)),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ),
                  if (i < items.length - 1)
                    Container(
                      height: 1,
                      margin: const EdgeInsets.symmetric(horizontal: 16),
                      color: AppColors.borderSubtle,
                    ),
                ],
              );
            }).toList(),
          ),
        ),
      ],
    );
  }

  Widget _posterFallback() => Container(
        color: AppColors.bgSurface,
        child: const Center(
          child: Icon(Icons.movie_creation_outlined,
              color: AppColors.textMuted, size: 60),
        ),
      );
}

// ─── Stat Card kecil ──────────────────────────────────────────────────────────
class _StatCard extends StatelessWidget {
  final IconData icon;
  final String   label;
  final String   value;
  final Color    color;

  const _StatCard({
    required this.icon,
    required this.label,
    required this.value,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 10),
        decoration: BoxDecoration(
          color: color.withOpacity(0.08),
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: color.withOpacity(0.2)),
        ),
        child: Column(
          children: [
            Icon(icon, color: color, size: 18),
            const SizedBox(height: 6),
            Text(value,
                style: TextStyle(
                    color: color,
                    fontSize: 13,
                    fontWeight: FontWeight.w800)),
            const SizedBox(height: 2),
            Text(label,
                style: const TextStyle(
                    color: AppColors.textMuted, fontSize: 10)),
          ],
        ),
      ),
    );
  }
}

// ─── Info Item model ──────────────────────────────────────────────────────────
class _InfoItem {
  final IconData icon;
  final String   label;
  final String   value;
  final Color    valueColor;

  const _InfoItem({
    required this.icon,
    required this.label,
    required this.value,
    required this.valueColor,
  });
}