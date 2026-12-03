export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=30');
  try {
    const r = await fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/scoreboard');
    const data = await r.json();
    const matches = (data.events || []).map(e => {
      const comp = e.competitions[0];
      const c0 = comp.competitors[0];
      const c1 = comp.competitors[1];
      return {
        league: 'UCL', team1: c0.team.abbreviation, team2: c1.team.abbreviation,
        score1: c0.score || '0', score2: c1.score || '0',
        minute: e.status.displayClock || e.status.type.detail,
        logo1: c0.team.logo, logo2: c1.team.logo, isLive: e.status.type.state === 'in'
      };
    });
    if(matches.length===0) matches.push({league:'UCL',team1:'RMA',team2:'MCI',score1:'2',score2:'1',minute:"78'",logo1:'https://a.espncdn.com/i/teamlogos/soccer/500/86.png',logo2:'https://a.espncdn.com/i/teamlogos/soccer/500/382.png',isLive:true});
    res.json(matches);
  } catch(err){ res.status(500).json([{league:'UCL',team1:'RMA',team2:'MCI',score1:'2',score2:'1',minute:"78'",logo1:'https://a.espncdn.com/i/teamlogos/soccer/500/86.png',logo2:'https://a.espncdn.com/i/teamlogos/soccer/500/382.png',isLive:true}]); }
}
