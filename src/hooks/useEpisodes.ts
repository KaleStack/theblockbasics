import { useState, useEffect, useCallback } from "react";
import { shortsList as initialShorts, type ShortReel, channelInfo } from "../data/content";

function parseEpisodeFromXML(entry: Element): ShortReel | null {
  try {
    const videoId = entry.getElementsByTagName("yt:videoId")[0]?.textContent?.trim();
    const title = entry.getElementsByTagName("title")[0]?.textContent?.trim();
    if (!videoId || !title) return null;

    const mediaGroup = entry.getElementsByTagName("media:group")[0];
    const description = mediaGroup?.getElementsByTagName("media:description")[0]?.textContent?.trim() || "";
    const thumbnail =
      mediaGroup?.getElementsByTagName("media:thumbnail")[0]?.getAttribute("url") ||
      `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
    const views = mediaGroup?.getElementsByTagName("media:statistics")[0]?.getAttribute("views");

    // Extract Episode number: e.g. "Crypto Word of the Day 12"
    const epMatch = title.match(/Crypto Word of the Day\s*(\d+)/i) || title.match(/Day\s*(\d+)/i);
    const episode = epMatch ? parseInt(epMatch[1], 10) : 0;

    // Extract Term
    const termMatch = title.match(/What is (?:a |an )?([^?|⛏️🖥️🧬📦⛽💸🔓🗝️👛💰⛓️]+)/i);
    const term = termMatch ? termMatch[1].trim() : "Crypto Term";

    let summary = "";
    if (description) {
      const summaryMatch = description.match(/In this short, we break down what (?:a |an )?.*?,\s*(.*?)(?:\.\s|\n|$)/i);
      if (summaryMatch) {
        summary = summaryMatch[1].trim();
        if (!summary.endsWith(".")) summary += ".";
      } else {
        const firstLine = description.split("\n").filter((l) => l.trim() && !l.startsWith("http") && !l.startsWith("#"))[1];
        summary = firstLine?.trim() || `Learn about ${term} in under 60 seconds.`;
      }
    } else {
      summary = `Quick 60-second explanation of ${term}.`;
    }

    let tag = "Basics";
    const lower = term.toLowerCase();
    if (lower.includes("key") || lower.includes("security")) tag = "Security";
    else if (lower.includes("node") || lower.includes("network")) tag = "Network";
    else if (lower.includes("mining") || lower.includes("hash") || lower.includes("consensus")) tag = "Security";
    else if (lower.includes("block")) tag = "Architecture";
    else if (lower.includes("gas") || lower.includes("fee")) tag = "Economics";
    else if (lower.includes("wallet")) tag = "Wallets";

    return {
      id: `ep-${episode || videoId}`,
      episode,
      term,
      title,
      views: views ? `${views} views` : "Latest",
      tag,
      duration: "0:60",
      videoId,
      youtubeUrl: `https://www.youtube.com/shorts/${videoId}`,
      thumbnail,
      summary,
    };
  } catch (err) {
    console.error("Error parsing XML entry:", err);
    return null;
  }
}

export function useEpisodes() {
  const [episodes, setEpisodes] = useState<ShortReel[]>(initialShorts);
  const [isLiveSyncing, setIsLiveSyncing] = useState(false);
  const [hasNewLiveEpisodes, setHasNewLiveEpisodes] = useState(false);

  const fetchLiveEpisodes = useCallback(async () => {
    try {
      setIsLiveSyncing(true);

      // Attempt to fetch through proxy endpoint or configured endpoint
      const res = await fetch("/api/youtube-feed", {
        headers: { Accept: "application/atom+xml, application/xml, text/xml" },
      });

      if (!res.ok) return;

      const xmlText = await res.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(xmlText, "text/xml");
      const entries = Array.from(doc.getElementsByTagName("entry"));

      if (!entries.length) return;

      const liveItems = entries
        .map(parseEpisodeFromXML)
        .filter((item): item is ShortReel => item !== null);

      if (!liveItems.length) return;

      setEpisodes((prev) => {
        const existingIds = new Set(prev.map((e) => e.videoId));
        const newOnes = liveItems.filter((item) => !existingIds.has(item.videoId));

        if (newOnes.length > 0) {
          setHasNewLiveEpisodes(true);
          // Prepend new episodes at the beginning, preserving descending episode order
          return [...newOnes, ...prev].sort((a, b) => b.episode - a.episode);
        }
        return prev;
      });
    } catch {
      // Silently keep using static episodes if offline or no proxy
    } finally {
      setIsLiveSyncing(false);
    }
  }, []);

  useEffect(() => {
    fetchLiveEpisodes();
    // Poll every 5 minutes while the page remains open
    const interval = setInterval(fetchLiveEpisodes, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchLiveEpisodes]);

  return {
    episodes,
    isLiveSyncing,
    hasNewLiveEpisodes,
    refreshEpisodes: fetchLiveEpisodes,
    channelInfo,
  };
}
