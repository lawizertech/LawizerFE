import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function unescapeInstagramUrl(raw: string): string {
  return raw
    .replace(/\\u0026/g, "&")
    .replace(/\\u0025/g, "%")
    .replace(/\\\//g, "/");
}

export async function GET(req: NextRequest) {
  const shortcode = req.nextUrl.searchParams.get("shortcode")?.trim();

  if (!shortcode || !/^[a-zA-Z0-9_-]{5,30}$/.test(shortcode)) {
    return NextResponse.json(
      { error: "Invalid Instagram shortcode" },
      { status: 400 }
    );
  }

  try {
    const embedUrl = `https://www.instagram.com/p/${encodeURIComponent(shortcode)}/embed/captioned/`;
    const res = await fetch(embedUrl, {
      cache: "no-store",
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; LawizerEmbed/1.0)",
      },
    });

    if (!res.ok) {
      return NextResponse.json(
        { shortcode, videoUrl: null, thumbnailUrl: null, embedUrl: `https://www.instagram.com/p/${shortcode}/embed/` },
        { status: 200 }
      );
    }

    const html = await res.text();
    const videoMatch = html.match(/"video_url":"((?:\\.|[^"\\])+)"/) || html.match(/\\"video_url\\":\\"((?:\\.|[^"\\])+)\\"/);
    const thumbMatch = html.match(/"thumbnail_src":"((?:\\.|[^"\\])+)"/) || html.match(/\\"thumbnail_src\\":\\"((?:\\.|[^"\\])+)\\"/);

    const videoUrl = videoMatch?.[1] ? unescapeInstagramUrl(videoMatch[1]) : null;
    const thumbnailUrl = thumbMatch?.[1] ? unescapeInstagramUrl(thumbMatch[1]) : null;

    return NextResponse.json(
      {
        shortcode,
        videoUrl,
        thumbnailUrl,
        embedUrl: `https://www.instagram.com/p/${shortcode}/embed/`,
      },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("[instagram-video] Failed to load embed metadata:", error);
    return NextResponse.json(
      {
        shortcode,
        videoUrl: null,
        thumbnailUrl: null,
        embedUrl: `https://www.instagram.com/p/${shortcode}/embed/`,
      },
      { status: 200 }
    );
  }
}
