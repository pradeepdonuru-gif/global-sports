import 'package:flutter/material.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  final pills = const [
    "All", "Live", "Cricket", "Football", "UCL", "IPL",
    "NBA", "NFL", "F1", "Tennis", "Kabaddi", "Hockey", "WWE", "eSports"
  ];

  @override
  Widget build(BuildContext context) {
    return CustomScrollView(
      slivers: [
        SliverAppBar(
          pinned: true,
          title: Row(children: [
            Container(width: 32, height: 32, decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(8)), child: const Center(child: Text('G', style: TextStyle(color: Colors.black, fontWeight: FontWeight.w900)))),
            const SizedBox(width: 10),
            const Text('GLOBAL SPORTS', style: TextStyle(fontWeight: FontWeight.w900, letterSpacing: -0.5)),
          ]),
          bottom: PreferredSize(
            preferredSize: const Size.fromHeight(48),
            child: SizedBox(
              height: 48,
              child: ListView.separated(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 12),
                itemCount: pills.length,
                separatorBuilder: (_, __) => const SizedBox(width: 8),
                itemBuilder: (_, i) => Chip(
                  label: Text(pills[i]),
                  backgroundColor: i == 0 ? Colors.white : const Color(0xFF1A1A1A),
                  labelStyle: TextStyle(color: i == 0 ? Colors.black : Colors.white, fontWeight: FontWeight.w600, fontSize: 13),
                ),
              ),
            ),
          ),
        ),
        SliverList.list(children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Column(children: [
              _liveCard(),
              const SizedBox(height: 12),
              _pollCardMbappe(),
            ]),
          )
        ])
      ],
    );
  }

  Widget _liveCard() => Container(
    padding: const EdgeInsets.all(16),
    decoration: BoxDecoration(color: const Color(0xFF111113), borderRadius: BorderRadius.circular(16), border: Border.all(color: const Color(0xFF1F1F1F))),
    child: Column(children: [
      Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: const [Text('LIVE • UCL • 78\'', style: TextStyle(fontSize: 11, color: Colors.white54)), Text('● 1.2M', style: TextStyle(color: Colors.redAccent, fontSize: 11))]),
      const SizedBox(height: 12),
      Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: const [
        Column(children: [CircleAvatar(radius: 20, backgroundColor: Colors.white), SizedBox(height: 6), Text('RMA', style: TextStyle(fontWeight: FontWeight.bold))]),
        Column(children: [Text('2 - 1', style: TextStyle(fontSize: 28, fontWeight: FontWeight.w900)), Text('Bernabéu', style: TextStyle(fontSize: 11, color: Colors.white54))]),
        Column(children: [CircleAvatar(radius: 20, backgroundColor: Colors.red), SizedBox(height: 6), Text('MCI', style: TextStyle(fontWeight: FontWeight.bold))]),
      ])
    ]),
  );

  Widget _pollCardMbappe() => Container(
    padding: const EdgeInsets.all(16),
    decoration: BoxDecoration(color: const Color(0xFF0F0F0F), borderRadius: BorderRadius.circular(16), border: Border.all(color: const Color(0xFF1E1E1E))),
    child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      const Text("Ballon d'Or 2025 Favorite?", style: TextStyle(fontWeight: FontWeight.bold)),
      const SizedBox(height: 4),
      const Text('12,847 votes • Ends in 4h', style: TextStyle(fontSize: 11, color: Colors.white54)),
      const SizedBox(height: 12),
      _pollRow('🇫🇷 Mbappé', 0.42, false),
      _pollRow('🇳🇴 Haaland', 0.33, false),
      _pollRow('🇧🇷 Vini Jr.', 0.25, true),
    ]),
  );

  Widget _pollRow(String name, double pct, bool selected) => Padding(
    padding: const EdgeInsets.only(bottom: 8),
    child: Column(children: [
      Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
        decoration: BoxDecoration(color: const Color(0xFF1A1A1A), borderRadius: BorderRadius.circular(8), border: selected ? Border.all(color: Colors.white24) : null),
        child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [Text(name), Text('${(pct*100).toInt()}%')]),
      ),
      const SizedBox(height: 4),
      LinearProgressIndicator(value: pct, backgroundColor: const Color(0xFF222222), color: Colors.white, minHeight: 2),
    ]),
  );
  }
