/**
 * sync-shorts.mjs
 * Auto-fetches the latest YouTube Shorts from @theblockbasics RSS feed
 * and updates src/data/content.ts with any new episodes.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CHANNEL_ID = "UCD5fTF-7u-xRolTs-XK8WHw";
const RSS_FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const CONTENT_FILE = path.resolve(__dirname, "../src/data/content.ts");

async function fetchLatestShorts() {
  console.log(`Fetching latest feed from ${RSS_FEED_URL}...`);
  const res = await fetch(RSS_FEED_URL, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; TheBlockBasicsSync/1.0)",
    },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch RSS feed: ${res.status} ${res.statusText}`);
  }

  const xml = await res.text();
  const entries = xml.split("<entry>").slice(1);
  const items = [];

  for (const entry of entries) {
    const videoIdMatch = entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/);
    const titleMatch = entry.match(/<title>(.*?)<\/title>/);
    const descMatch = entry.match(/<media:description>([\s\S]*?)<\/media:description>/);
    const thumbMatch = entry.match(/<media:thumbnail url="(.*?)"/);
    const publishedMatch = entry.match(/<published>(.*?)<\/published>/);
    const viewsMatch = entry.match(/<media:statistics views="(\d+)"/);

    if (!videoIdMatch || !titleMatch) continue;

    const videoId = videoIdMatch[1].trim();
    const rawTitle = titleMatch[1].trim();
    const description = descMatch ? descMatch[1].trim() : "";
    const views = viewsMatch ? `${viewsMatch[1]} views` : "Latest";

    // Extract Episode Number & Term: e.g. "What is Mining? ⛏️ | Crypto Word of the Day 11"
    const epMatch = rawTitle.match(/Crypto Word of the Day\s*(\d+)/i) || rawTitle.match(/Day\s*(\d+)/i);
    const episodeNum = epMatch ? parseInt(epMatch[1], 10) : 0;

    // Extract Term e.g. "What is (a )?(.*?)\?"
    const termMatch = rawTitle.match(/What is (?:a |an )?([^?|⛏️🖥️🧬📦⛽💸🔓🗝️👛💰⛓️]+)/i);
    const term = termMatch ? termMatch[1].trim() : "Crypto Concept";

    // Clean summary from description
    let summary = "";
    if (description) {
      const summaryMatch = description.match(/In this short, we break down what (?:a |an )?.*?,\s*(.*?)(?:\.\s|\n|$)/i);
      if (summaryMatch) {
        summary = summaryMatch[1].trim();
        if (!summary.endsWith(".")) summary += ".";
      } else {
        const firstLine = description.split("\n").filter((l) => l.trim() && !l.startsWith("http") && !l.startsWith("#"))[1] || "";
        summary = firstLine.trim() || `Learn about ${term} in under 60 seconds.`;
      }
    } else {
      summary = `Quick 60-second explanation of ${term}.`;
    }

    // Assign category tag based on term
    let tag = "Basics";
    const lower = term.toLowerCase();
    if (lower.includes("key") || lower.includes("security")) tag = "Security";
    else if (lower.includes("node") || lower.includes("network")) tag = "Network";
    else if (lower.includes("mining") || lower.includes("hash") || lower.includes("consensus")) tag = "Security";
    else if (lower.includes("block")) tag = "Architecture";
    else if (lower.includes("gas") || lower.includes("fee")) tag = "Economics";
    else if (lower.includes("wallet")) tag = "Wallets";

    items.push({
      id: `ep-${episodeNum || videoId}`,
      episode: episodeNum,
      term,
      title: rawTitle,
      views,
      tag,
      duration: "0:60",
      videoId,
      youtubeUrl: `https://www.youtube.com/shorts/${videoId}`,
      thumbnail: thumbMatch ? thumbMatch[1] : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      summary,
      published: publishedMatch ? publishedMatch[1] : new Date().toISOString(),
    });
  }

  return items;
}

export async function runSync() {
  try {
    const latestItems = await fetchLatestShorts();
    console.log(`Fetched ${latestItems.length} items from YouTube RSS.`);

    const currentContent = fs.readFileSync(CONTENT_FILE, "utf-8");

    // Read existing shortsList from content.ts
    const listRegex = /export const shortsList: ShortReel\[\] = (\[[\s\S]*?\]);/;
    const match = currentContent.match(listRegex);
    let existingList = [];
    if (match) {
      try {
        existingList = eval(match[1]);
      } catch (e) {
        console.warn("Could not eval existing list, using raw merge:", e);
      }
    }

    // Merge by videoId
    const map = new Map();
    // Add existing items
    for (const item of existingList) {
      map.set(item.videoId, item);
    }
    // Add/overwrite with newly fetched items
    let newCount = 0;
    for (const item of latestItems) {
      if (!map.has(item.videoId)) {
        newCount++;
        console.log(`✨ Found new short: "${item.title}"`);
      }
      map.set(item.videoId, {
        ...(map.get(item.videoId) || {}),
        ...item,
      });
    }

    // Sort descending by episode number (newest first)
    const mergedList = Array.from(map.values()).sort((a, b) => (b.episode || 0) - (a.episode || 0));

    if (newCount === 0) {
      console.log("No new shorts found. Content is already up to date.");
      return;
    }

    const updatedContent = currentContent.replace(
      listRegex,
      `export const shortsList: ShortReel[] = ${JSON.stringify(mergedList, null, 2)};`
    );

    fs.writeFileSync(CONTENT_FILE, updatedContent, "utf-8");
    console.log(`Successfully added ${newCount} new short(s) to src/data/content.ts!`);
  } catch (err) {
    console.error("Error during sync:", err);
  }
}

runSync();
