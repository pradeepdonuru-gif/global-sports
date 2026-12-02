// api/matches.js - Vercel Serverless Proxy (CORS fix)
export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  
  const CRIC_KEY = "7a8607d0-485b-4d9f-98c6-130d3e3b078e";
  
  try {
    // Cricketdata.org - real live
    const cricRes = await fetch("https://api.cricketdata.org/v1/currentMatches", {
      headers: { "apikey": CRIC_KEY }
    });
    const cricData = await cricRes.json();
    
    // ESPN Football + NBA
    const espnUrls = [
      "https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard",
      "https://site.api.espn.com/apis/site/v2/sports/soccer/esp.1/scoreboard",
      "https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard"
    ];
    let espnData = [];
    for(let url of espnUrls){
      try{
        const r = await fetch(url);
        const j = await r.json();
        if(j.events) espnData.push(...j.events.slice(0,3));
      }catch(e){}
    }
    
    res.json({ cricket: cricData, espn: espnData, status: "success" });
  } catch (e) {
    res.json({ error: e.message, status: "proxy_error" });
  }
}
