import { readFile, writeFile } from 'node:fs/promises';

const previous = JSON.parse(await readFile('lastfm.json', 'utf8'));
const completed = previous.tracks.filter(t => t['@attr']?.nowplaying !== 'true');
async function request(url) {
  const response = await fetch(url, {signal: AbortSignal.timeout(12000)});
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}

let tracks, source = 'lastfm';
try {
  const params = new URLSearchParams({
    method: 'user.getRecentTracks', user: 'saltsaltsalty',
    api_key: process.env.LASTFM_API_KEY, format: 'json', limit: '10'
  });
  const data = await request('https://ws.audioscrobbler.com/2.0/?' + params);
  const value = data.recenttracks?.track;
  if (!value || ![].concat(value).length) throw new Error('No tracks');
  tracks = [].concat(value);
} catch {
  console.warn('Last.fm unavailable. Checking public Spotify presence.');
  source = 'spotify';
  const {data} = await request('https://api.lanyard.rest/v1/users/903330250610577418');
  if (!data?.discord_status) throw new Error('Presence unavailable');
  const song = data.listening_to_spotify && data.spotify;
  const start = Number(song?.timestamps?.start);
  tracks = completed;
  if (song?.song && start > Number(completed[0]?.date?.uts || 0)*1000 + 999 && song.timestamps.end > Date.now()) {
    tracks = [{name:song.song, artist:{'#text':song.artist}, source,
      url:'https://open.spotify.com/track/' + song.track_id,
      date:{uts:String(Math.floor(start/1000))}}, ...completed].slice(0,10);
  } else {
    console.log('No new Spotify track observed.');
  }
}
if (source !== previous.source || JSON.stringify(tracks) !== JSON.stringify(previous.tracks)
    || tracks.some(t => t['@attr']?.nowplaying === 'true')) {
  await writeFile('lastfm.json', JSON.stringify({ updatedAt:new Date().toISOString(), source, tracks }, null, 2) + '\n');
}
