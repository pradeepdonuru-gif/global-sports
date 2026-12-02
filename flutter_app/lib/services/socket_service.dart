import 'package:socket_io_client/socket_io_client.dart' as IO;

typedef LiveScoreCallback = void Function(Map<String, dynamic> data);

class SocketService {
  static final SocketService _instance = SocketService._internal();
  factory SocketService() => _instance;
  SocketService._internal();

  IO.Socket? _socket;
  final List<LiveScoreCallback> _listeners = [];

  void connect() {
    if (_socket != null && _socket!.connected) return;

    _socket = IO.io('https://api.globalsports.live', <String, dynamic>{
      'transports': ['websocket'],
      'autoConnect': true,
    });

    _socket!.onConnect((_) {
      print('Socket connected: ${_socket!.id}');
      _socket!.emit('join_room', 'global_live');
    });

    _socket!.on('live_score', (data) {
      final map = data is Map ? Map<String, dynamic>.from(data) : {'raw': data};
      for (var cb in _listeners) {
        cb(map);
      }
    });

    _socket!.onDisconnect((_) => print('Socket disconnected'));
  }

  void onLiveScore(LiveScoreCallback cb) {
    _listeners.add(cb);
  }

  void disconnect() {
    _socket?.disconnect();
    _socket = null;
  }
}
