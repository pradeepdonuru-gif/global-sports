import 'dart:convert';
import 'package:http/http.dart' as http;

class ApiService {
  static const baseUrl = 'https://api.globalsports.live';
  // Fallback to NestJS local
  static const localUrl = 'http://localhost:3000';

  Future<List> getMatches() async {
    try {
      final res = await http.get(Uri.parse('$baseUrl/matches')).timeout(const Duration(seconds: 5));
      if (res.statusCode == 200) {
        return jsonDecode(res.body) as List;
      }
    } catch (_) {}
    // Mock data if API down
    return [
      {"home": "RMA", "away": "MCI", "league": "UCL", "time": "78'", "status": "LIVE"},
      {"home": "CSK", "away": "MI", "league": "IPL", "time": "19:30 IST", "status": "UPCOMING"},
      {"home": "GSW", "away": "LAL", "league": "NBA", "time": "FT", "status": "ENDED 112-108"},
      {"home": "VER", "away": "LEC", "league": "F1", "time": "Monaco GP", "status": "QUALI"},
    ];
  }

  Future<Map<String, dynamic>> votePoll(String pollId, String option) async {
    final res = await http.post(
      Uri.parse('$baseUrl/polls/$pollId/vote'),
      body: jsonEncode({"option": option}),
      headers: {"Content-Type": "application/json"},
    );
    return jsonDecode(res.body);
  }

  Future<List> getSocialFeed() async {
    final res = await http.get(Uri.parse('$baseUrl/social/feed'));
    if (res.statusCode == 200) return jsonDecode(res.body);
    return [];
  }
}
