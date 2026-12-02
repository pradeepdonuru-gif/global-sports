import { Controller, Get, Param, Query, UseInterceptors, CacheInterceptor } from '@nestjs/common';
import { MatchesService } from './matches.service';

@Controller('matches')
@UseInterceptors(CacheInterceptor)
export class MatchesController {
  constructor(private readonly matchesService: MatchesService) {}

  @Get()
  async findAll(@Query('league') league?: string, @Query('status') status?: 'live' | 'upcoming' | 'finished') {
    if (league) {
      return this.matchesService.findByLeague(league);
    }
    if (status === 'live') {
      return this.matchesService.getLiveMatches();
    }
    return this.matchesService.findAll();
  }

  @Get('live')
  async getLive() {
    return this.matchesService.getLiveMatches();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.matchesService.findOne(id);
  }

  @Get(':id/commentary')
  async getCommentary(@Param('id') id: string) {
    return this.matchesService.getCommentary(id);
  }

  @Get(':id/social')
  async getMatchSocial(@Param('id') id: string) {
    return this.matchesService.getMatchSocialFeed(id);
  }
}
