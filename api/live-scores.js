export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  try {
    const r = await fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/scoreboard');
    const data = await r.json();
    
    const matches = (data.events || []).slice(0, 5).map(e => {
      const comp = e.competitions[0];
      const c0 = comp.competitors[0];
      const c1 = comp.competitors[1];
      return {
        league: 'UCL',
        team1: c0.team.abbreviation,
        team2: c1.team.abbreviation,
        name1: c0.team.displayName,
        name2: c1.team.displayName,
        score1: c0.score || '0',
        score2: c1.score || '0',
        minute: e.status.displayClock || e.status.type.detail,
        state: e.status.type.state,
        logo1: c0.team.logo,
        logo2: c1.team.logo,
        isLive: e.status.type.state === 'in'
      };
    });

    // Fallback if no live UCL - show dummy RMA vs MCI for demo
    if(matches.length === 0){
      res.json([{
        league: 'UCL', team1: 'RMA', team2: 'MCI', name1: 'Real Madrid', name2: 'Man City',
        score1: '2', score2: '1', minute: "78'", state: 'in',
        logo1: 'https://a.espncdn.com/i/teamlogos/soccer/500/86.png',
        logo2: 'https://a.espncdn.com/i/teamlogos/soccer/500/382.png',
        isLive: true
      }]);
    } else {
      res.json(matches);
    }
  } catch(err){
    res.status(500).json({error: err.message});
  }
}
