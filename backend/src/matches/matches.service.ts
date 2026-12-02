import { Injectable, Logger, Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { LiveGateway } from '../gateway/live.gateway';

type Match = {
  id: string;
  home: string;
  away: string;
  league: string;
  time: string;
  status: 'LIVE' | 'UPCOMING' | 'ENDED' | 'HALFTIME';
  score?: string;
  minute?: string;
};

@Injectable()
export class MatchesService {
  private readonly logger = new Logger(MatchesService.name);
  private readonly mockMatches: Match[] = [
    { id: 'ucl_rm_mci', home: 'RMA', away: 'MCI', league: 'UCL', time: "78'", status: 'LIVE', score: '2-1', minute: "78'" },
    { id: 'ipl_csk_mi', home: 'CSK', away: 'MI', league: 'IPL', time: '19:30 IST', status: 'UPCOMING' },
    { id: 'nba_gsw_lal', home: 'GSW', away: 'LAL', league: 'NBA', time: 'FT', status: 'ENDED', score: '112-108' },
    { id: 'f1_monaco', home: 'VER', away: 'LEC', league: 'F1', time: 'Monaco GP', status: 'UPCOMING' },
    { id: 'cricket_ind_pak', home: 'IND', away: 'PAK', league: 'Cricket', time: '15:00 IST', status: 'LIVE', score: 'IND 187/3 (18.2)', minute: '18.2ov' },
  ];

  constructor(
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
    private readonly liveGateway: LiveGateway,
  ) {
    // Simulate live score push every 8 sec
    setInterval(() => this.pushRandomLiveUpdate(), 8000);
  }

  async findAll(): Promise<Match[]> {
    const cached = await this.cacheManager.get<Match[]>('matches:all');
    if (cached) {
      this.logger.log('Cache HIT: matches:all');
      return cached;
    }
    this.logger.log('Cache MISS: matches:all -> fetching');
    // In prod: fetch from DB / external API
    await this.cacheManager.set('matches:all', this.mockMatches, 30 * 1000); // 30s TTL
    return this.mockMatches;
  }

  async getLiveMatches(): Promise<Match[]> {
    const cached = await this.cacheManager.get<Match[]>('matches:live');
    if (cached) return cached;

    const live = this.mockMatches.filter(m => m.status === 'LIVE');
    await this.cacheManager.set('matches:live', live, 10 * 1000); // 10s TTL for live
    return live;
  }

  async findByLeague(league: string): Promise<Match[]> {
    const key = `matches:league:${league.toLowerCase()}`;
    const cached = await this.cacheManager.get<Match[]>(key);
    if (cached) return cached;

    const filtered = this.mockMatches.filter(m => m.league.toLowerCase() === league.toLowerCase());
    await this.cacheManager.set(key, filtered, 60 * 1000);
    return filtered;
  }

  async findOne(id: string): Promise<Match | undefined> {
    const key = `match:${id}`;
    const cached = await this.cacheManager.get<Match>(key);
    if (cached) return cached;

    const match = this.mockMatches.find(m => m.id === id);
    if (match) await this.cacheManager.set(key, match, 20 * 1000);
    return match;
  }

  async getCommentary(id: string) {
    // Would fetch from external API + cache 5s
    const key = `commentary:${id}`;
    const cached = await this.cacheManager.get(key);
    if (cached) return cached;

    const data = { matchId: id, events: [{ min: "78'", text: "Vinícius Jr. scores! Assist by Mbappé" }] };
    await this.cacheManager.set(key, data, 5 * 1000);
    return data;
  }

  async getMatchSocialFeed(id: string) {
    return [
      { user: 'Fabrizio Romano', text: 'Mbappé scores again! Here we go...', likes: 24300 },
      { user: 'NBA Central', text: 'Curry from downtown!', likes: 18900 },
    ];
  }

  private async pushRandomLiveUpdate() {
    const live = this.mockMatches.filter(m => m.status === 'LIVE');
    if (live.length === 0) return;
    const random = live[Math.floor(Math.random() * live.length)];
    const update = {
      matchId: random.id,
      match: `${random.home} vs ${random.away}`,
      score: random.score ?? '2-1',
      minute: `${Math.floor(Math.random() * 90)}'`,
      league: random.league as any,
      events: [{ type: 'attack', team: random.home }],
    };
    this.liveGateway.emitLiveScore(update);
    // Invalidate live cache to reflect new score
    await this.cacheManager.del('matches:live');
  }
}
