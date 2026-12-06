export const YOUTUBE_CHANNEL_ID = "UCWe9j9e-1YWEyEwM2YpPrkg"; // verified for @BiblicalArmorApologetics
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@BiblicalArmorApologetics";
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;

export type YouTubeVideo = {
  id: string;
  title: string;
  description: string;
  publishedAt: string; // ISO string
  url: string;
  thumbnail: string;
};

function decodeEntities(s: string): string {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&"); // keep &amp; last
}

function pick(block: string, re: RegExp): string {
  const m = block.match(re);
  return m ? decodeEntities(m[1].trim()) : "";
}

export async function getLatestVideos(limit = 6): Promise<YouTubeVideo[]> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const xml = await res.text();
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
    const videos: YouTubeVideo[] = [];
    for (const entry of entries) {
      const id = pick(entry, /<yt:videoId>([^<]+)<\/yt:videoId>/);
      const title = pick(entry, /<title>([^<]*)<\/title>/);
      if (!id || !title) continue;
      videos.push({
        id,
        title,
        description: pick(entry, /<media:description>([\s\S]*?)<\/media:description>/),
        publishedAt: pick(entry, /<published>([^<]+)<\/published>/),
        url: `https://www.youtube.com/watch?v=${id}`,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      });
    }
    return videos.slice(0, limit);
  } catch {
    return [];
  }
}
