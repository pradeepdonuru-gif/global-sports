import 'package:flutter/material.dart';
import '../services/socket_service.dart';

class LiveScreen extends StatefulWidget {
  const LiveScreen({super.key});

  @override
  State<LiveScreen> createState() => _LiveScreenState();
}

class _LiveScreenState extends State<LiveScreen> {
  final socket = SocketService();
  List<Map<String, dynamic>> liveScores = [];

  @override
  void initState() {
    super.initState();
    socket.onLiveScore((data) {
      if (!mounted) return;
      setState(() {
        liveScores.insert(0, data);
        if (liveScores.length > 50) liveScores.removeLast();
      });
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Live • 24 matches'), backgroundColor: const Color(0xFF0E0E0E)),
      body: ListView.separated(
        padding: const EdgeInsets.all(12),
        itemCount: liveScores.isEmpty ? 8 : liveScores.length,
        separatorBuilder: (_, __) => const SizedBox(height: 10),
        itemBuilder: (_, i) {
          if (liveScores.isEmpty) {
            return _skeletonCard();
          }
          final m = liveScores[i];
          return Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(color: const Color(0xFF111113), borderRadius: BorderRadius.circular(14), border: Border.all(color: const Color(0xFF1E1E1E))),
            child: Row(mainAxisAlignment: MainAxisAlignment.spaceBetween, children: [
              Text(m['match'] ?? 'RMA vs MCI', style: const TextStyle(fontWeight: FontWeight.bold)),
              Text(m['score'] ?? '2-1', style: const TextStyle(fontWeight: FontWeight.w900)),
              Text(m['minute'] ?? "78'", style: const TextStyle(color: Colors.redAccent, fontSize: 12)),
            ]),
          );
        },
      ),
    );
  }

  Widget _skeletonCard() => Container(
    height: 72,
    decoration: BoxDecoration(color: const Color(0xFF111113), borderRadius: BorderRadius.circular(14)),
  BorderRadius.circular(14)),
  );
}
