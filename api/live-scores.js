export default async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin','*');
  const sport = req.query.sport || 'football';
  try{
    let url = '';
    if(sport==='cricket'){
      url = 'https://site.api.espn.com/apis/site/v2/sports/cricket/53141/scoreboard'; // IPL
    }else{
      url = 'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard'; // Premier League - TODAY real matches untayi
    }
    const r = await fetch(url);
    const data = await r.json();
    const matches = (data.events||[]).slice(0,10).map(e=>{
      const comp=e.competitions[0];
      const c0=comp.competitors[0];
      const c1=comp.competitors[1];
      return{
        league: e.league?.abbreviation || 'LIVE',
        team1: c0.team.abbreviation, team2: c1.team.abbreviation,
        score1: c0.score||'0', score2: c1.score||'0',
        minute: e.status.displayClock || e.status.type.detail,
        logo1: c0.team.logo, logo2: c1.team.logo,
        isLive: e.status.type.state==='in', date: e.date
      }
    });
    res.json(matches);
  }catch(err){ res.json([]); }
}
