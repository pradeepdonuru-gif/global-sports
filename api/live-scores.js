export default async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Cache-Control','s-maxage=30');
  const sport = req.query.sport || 'football';
  
  try{
    let urls = [];
    if(sport==='cricket'){
      urls = ['https://site.api.espn.com/apis/site/v2/sports/cricket/93418/scoreboard']; // recent
    } else if(sport==='ucl'){
      urls = ['https://site.api.espn.com/apis/site/v2/sports/soccer/uefa.champions/scoreboard'];
    } else {
      // football = Today real matches ke liye eng.1 + la liga + ucl mix
      urls = [
        'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard',
        'https://site.api.espn.com/apis/site/v2/sports/soccer/esp.1/scoreboard'
      ];
    }

    let allEvents = [];
    for(let url of urls){
      const r = await fetch(url);
      const d = await r.json();
      if(d.events) allEvents.push(...d.events);
    }

    const matches = allEvents.slice(0,15).map(e=>{
      const comp = e.competitions[0];
      const c0 = comp.competitors[0];
      const c1 = comp.competitors[1];
      return{
        league: comp.league?.abbreviation || e.league?.abbreviation || 'LIVE',
        team1: c0.team.abbreviation,
        team2: c1.team.abbreviation,
        team1Full: c0.team.displayName,
        team2Full: c1.team.displayName,
        score1: c0.score ?? '0',
        score2: c1.score ?? '0',
        minute: comp.status?.displayClock || e.status.type.detail || 'LIVE',
        venue: comp.venue?.fullName || e.competitions[0].venue?.fullName || '',
        logo1: c0.team.logos?.[0]?.href || c0.team.logo,
        logo2: c1.team.logos?.[0]?.href || c1.team.logo,
        isLive: e.status.type.state==='in' || e.status.type.state==='pre',
        date: e.date
      }
    });

    if(matches.length===0){
      return res.json([{ 
        empty:true, 
        league:'UCL', 
        message:'No UCL matches today (Dec 3). Next Matchday 6 starts Dec 8, 11:15 PM IST',
        team1:'VIL', team2:'SAB', score1:'-', score2:'-', minute:'Dec 8'
      }]);
    }

    res.json(matches);
  }catch(err){
    res.json([{ empty:true, message:'API error', team1:'CHE', team2:'CRY', score1:'2', score2:'1'}]);
  }
}
