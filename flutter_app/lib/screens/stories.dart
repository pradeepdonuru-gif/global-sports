import 'package:flutter/material.dart';
import 'package:video_player/video_player.dart';

class StoriesScreen extends StatefulWidget {
  const StoriesScreen({super.key});

  @override
  State<StoriesScreen> createState() => _StoriesScreenState();
}

class _StoriesScreenState extends State<StoriesScreen> {
  final stories = [
    {"user": "IPL Official", "img": "https://picsum.photos/200/400?1"},
    {"user": "UCL", "img": "https://picsum.photos/200/400?2"},
    {"user": "NBA", "img": "https://picsum.photos/200/400?3"},
    {"user": "F1", "img": "https://picsum.photos/200/400?4"},
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Stories • 24h')),
      body: GridView.builder(
        padding: const EdgeInsets.all(12),
        gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2, childAspectRatio: 0.7, crossAxisSpacing: 12, mainAxisSpacing: 12),
        itemCount: stories.length,
        itemBuilder: (_, i) {
          final s = stories[i];
          return Container(
            decoration: BoxDecoration(borderRadius: BorderRadius.circular(16), image: DecorationImage(image: NetworkImage(s['img']!), fit: BoxFit.cover)),
            child: Container(
              decoration: BoxDecoration(borderRadius: BorderRadius.circular(16), gradient: LinearGradient(begin: Alignment.topCenter, end: Alignment.bottomCenter, colors: [Colors.transparent, Colors.black.withOpacity(0.8)])),
              padding: const EdgeInsets.all(12),
              alignment: Alignment.bottomLeft,
              child: Text(s['user']!, style: const TextStyle(fontWeight: FontWeight.bold)),
            ),
          );
        },
      ),
    );
  }
}
