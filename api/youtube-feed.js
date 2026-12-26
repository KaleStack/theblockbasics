const CHANNEL_ID = "UCD5fTF-7u-xRolTs-XK8WHw";
const RSS_FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const response = await fetch(RSS_FEED_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; TheBlockBasicsFeed/1.0)",
        Accept: "application/atom+xml, application/xml, text/xml",
      },
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: "Failed to fetch YouTube RSS feed" });
    }

    const xml = await response.text();
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    return res.status(200).send(xml);
  } catch {
    return res.status(502).json({ error: "Unable to reach YouTube RSS feed" });
  }
}
