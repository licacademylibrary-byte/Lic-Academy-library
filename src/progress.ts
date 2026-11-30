import { recordFinished } from './activity';

// Which story videos each person has watched, saved on this device (separately for each signed-in person).
const KEY = 'lic-watched';
const keyFor = (username?: string | null) => `${KEY}:${(username || 'guest').toLowerCase()}`;

export function watchedVideos(username?: string | null): Set<string> {
  try {
    return new Set<string>(JSON.parse(localStorage.getItem(keyFor(username)) || '[]'));
  } catch {
    return new Set();
  }
}

export function markWatched(username: string | null | undefined, videoId: string) {
  try {
    recordFinished(username, videoId); // counts towards today's goal
    const set = watchedVideos(username);
    if (set.has(videoId)) return;
    set.add(videoId);
    localStorage.setItem(keyFor(username), JSON.stringify([...set]));
  } catch {
    // storage unavailable: nothing to remember
  }
}
