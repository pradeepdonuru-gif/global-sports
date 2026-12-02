import 'package:flutter/material.dart';

class SocialScreen extends StatelessWidget {
  const SocialScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Social • Fan Feed')),
      body: ListView(
        padding: const EdgeInsets.all(12),
        children: [
          _pollCard(
            title: "Best rivalry in sports?",
            subtitle: "12,390 votes • Global Sports Poll",
            options: {
              "Messi vs Ronaldo": 44,
              "India vs Pakistan": 31,
              "Lakers vs Celtics": 15,
              "VER vs HAM": 10,
            },
          ),
          const SizedBox(height: 12),
          _feedCard(
            name: "Fabrizio Romano",
            verified: true,
            time: "2m",
            content: "🚨 BREAKING: Mbappé to Real Madrid done. Medical tomorrow. Here we go! 🤍",
            likes: "24.3k",
          ),
          _feedCard(
            name: "NBA Central",
            verified: false,
            isLive: true,
            time: "5m",
            content: "Steph Curry drops 52 PTS, 12-19 from three. Warriors take Game 7. Unreal 🔥",
            likes: "18.9k",
          ),
        ],
      ),
    );
  }

  Widget _pollCard({required String title, required String subtitle, required Map<String, int> options}) {
    return Container(
      padding: const EdgeInsets.all(16),
      decoration: BoxDecoration(color: const Color(0xFF0F0F0F), borderRadius: BorderRadius.circular(16), border: Border.all(color: const Color(0xFF1E1E1E))),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(title, style: const TextStyle(fontWeight: FontWeight.bold)),
        const SizedBox(height: 4),
        Text(subtitle, style: const TextStyle(color: Colors.white54, fontSize: 11)),
        const SizedBox(height: 12),
        ...options.entries.map((e) => Padding(
          padding: const EdgeInsets.only(bottom: 8),
          child: Column(children: [
            Container(
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(color: const Color(0xFF1A1A1A), borderRadius: BorderRadius.circular(8)),
              child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [Text(e.key), Text("${e.value}%")]),
            ),
            const SizedBox(height: 4),
            LinearProgressIndicator(value: e.value / 100, color: Colors.white, backgroundColor: const Color(0xFF222222), minHeight: 2),
          ]),
        )),
      ]),
    );
  }

  Widget _feedCard({required String name, bool verified = false, bool isLive = false, required String time, required String content, required String likes}) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(color: const Color(0xFF111113), borderRadius: BorderRadius.circular(16), border: Border.all(color: const Color(0xFF1F1F1F))),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        const CircleAvatar(radius: 20, backgroundColor: Colors.white24),
        const SizedBox(width: 12),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Row(children: [
              Text(name, style: const TextStyle(fontWeight: FontWeight.bold)),
              const SizedBox(width: 6),
              if (verified) Container(padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2), decoration: BoxDecoration(color: Colors.blue, borderRadius: BorderRadius.circular(4)), child: const Text('VERIFIED', style: TextStyle(fontSize: 8))),
              if (isLive) Container(padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2), decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(4)), child: const Text('LIVE', style: TextStyle(fontSize: 8, color: Colors.black))),
              const SizedBox(width: 6),
              Text('• $time', style: const TextStyle(color: Colors.white54, fontSize: 11)),
            ]),
            const SizedBox(height: 6),
            Text(content),
            const SizedBox(height: 8),
            Text('❤️ $likes • 💬 1.2k • ↗️ Share', style: const TextStyle(color: Colors.white54, fontSize: 11)),
          ]),
        )
      ]),
    );
  }
}
