// --- NEW: ESPN API - Free, No Key, Works on Vercel ---
async function loadLive(sport){
  currentSport=sport;
  const badge=document.getElementById('live-badge');
  const watching=document.getElementById('watching');
  const list=document.getElementById('matches-list');
  badge.innerText='LOADING • '+sport.toUpperCase()+' • ESPN LIVE';
  
  // Sport -> ESPN League Map
  let url = '';
  if(sport==='Cricket') url = 'https://site.api.espn.com/apis/site/v2/sports/cricket/ipl/scoreboard';
  else if(sport==='Basketball') url = 'https://site.api.espn.com/apis/site/v2/sports/basketball/nba/scoreboard';
  else if(sport==='American Football') url = 'https://site.api.espn.com/apis/site/v2/sports/football/nfl/scoreboard';
  else if(sport==='Motorsport') url = 'https://site.api.espn.com/apis/site/v2/sports/racing/f1/scoreboard';
  else url = 'https://site.api.espn.com/apis/site/v2/sports/soccer/eng.1/scoreboard'; // Football Default

  try{
    let res = await fetch(url);
    let data = await res.json();
    let events = data.events || [];

    if(events.length===0){
      badge.innerText='NO LIVE NOW • '+sport.toUpperCase();
      watching.innerText='● No live match right now';
      list.innerHTML=`<div class="bg-zinc-900 rounded-2xl p-4 text-center border border-zinc-800"><p class="font-bold">No Live ${sport} Match Right Now</p><p class="text-xs text-zinc-500 mt-1">KhelScorer auto-refreshes every 30 sec.</p></div>`;
      document.getElementById('score-display').innerText='- : -';
      return;
    }

    document.getElementById('live-count').innerText=events.length;
    const ev = events[0];
    const comp = ev.competitions[0];
    const home = comp.competitors.find(c=>c.homeAway==='home');
    const away = comp.competitors.find(c=>c.homeAway==='away');

    document.getElementById('team1-abbr').innerText=home.team.abbreviation || home.team.shortDisplayName;
    document.getElementById('team1-name').innerText=home.team.displayName;
    document.getElementById('team2-abbr').innerText=away.team.abbreviation || away.team.shortDisplayName;
    document.getElementById('team2-name').innerText=away.team.displayName;
    document.getElementById('score-display').innerText=`${home.score ?? '-'} : ${away.score ?? '-'}`;
    document.getElementById('venue-display').innerText=ev.name || comp.venue?.fullName || 'KhelScorer Live';
    document.getElementById('status-display').innerText=(comp.status?.type?.shortDetail || 'LIVE');
    if(home.team.logo) document.getElementById('logo1-img').src=home.team.logo;
    if(away.team.logo) document.getElementById('logo2-img').src=away.team.logo;
    badge.innerText='🔴 LIVE • '+(ev.league?.name || sport).toUpperCase();
    watching.innerText='● '+(comp.status?.type?.shortDetail || 'LIVE')+' • ESPN Live';

    list.innerHTML=events.slice(0,10).map(e=>{
      const c=e.competitions[0];
      const h=c.competitors.find(x=>x.homeAway==='home');
      const a=c.competitors.find(x=>x.homeAway==='away');
      return `<div class="bg-zinc-900 rounded-2xl p-3 flex justify-between items-center border border-zinc-800">
        <div class="flex items-center gap-2 w-[35%]"><img src="${h.team.logo||''}" class="w-7 h-7 bg-white rounded-full p-1 object-contain"><span class="font-bold text-sm truncate">${h.team.shortDisplayName}</span></div>
        <div class="text-center"><p class="font-black">${h.score ?? '-'} - ${a.score ?? '-'}</p><p class="text-[10px] text-[#00FF7A]">${c.status?.type?.shortDetail||'LIVE'}</p></div>
        <div class="flex items-center gap-2 justify-end w-[35%]"><span class="font-bold text-sm truncate">${a.team.shortDisplayName}</span><img src="${a.team.logo||''}" class="w-7 h-7 bg-white rounded-full p-1 object-contain"></div>
      </div>`
    }).join('');
  }catch(e){
    console.error(e);
    watching.innerText='Offline - Try Refresh';
    list.innerHTML='<p class="text-center text-red-400 text-sm py-4">Still loading... Check internet & refresh</p>';
  }
}
