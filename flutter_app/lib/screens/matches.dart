import 'package:flutter/material.dart';
import '../services/api_service.dart';

class MatchesScreen extends StatelessWidget {
  const MatchesScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final api = ApiService();
    return Scaffold(
      appBar: AppBar(title: const Text('Matches')),
      body: FutureBuilder(
        future: api.getMatches(),
        builder: (context, snapshot) {
          if (!snapshot.hasData) return const Center(child: CircularProgressIndicator());
          final matches = snapshot.data as List;
          return ListView.builder(
            padding: const EdgeInsets.all(12),
            itemCount: matches.length,
            itemBuilder: (_, i) {
              final m = matches[i];
              return Card(
                color: const Color(0xFF111113),
                child: ListTile(
                  title: Text("${m['home']} vs ${m['away']}", style: const TextStyle(fontWeight: FontWeight.bold)),
                  subtitle: Text("${m['league']} • ${m['time']}"),
                  trailing: Text(m['status'], style: const TextStyle(color: Colors.greenAccent)),
                ),
              );
            },
          );
        },
      ),
    );
  }
}
