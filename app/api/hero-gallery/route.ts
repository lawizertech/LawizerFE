import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_HERO_WORK_IMAGES,
  DEFAULT_NGO_DRIVE_ITEMS,
  HERO_DRIVE_FOLDER_URL,
  HeroGalleryImage,
  extractDriveFolderId,
} from "@/lib/hero-gallery-config";

export const dynamic = "force-dynamic";

// Curated titles & section classification for initial files in the shared Drive folder.
// Any NEW file uploaded to Google Drive is automatically included in the live feed.
const KNOWN_FILE_META: Record<
  string,
  { tag: string; title: string; caption?: string; sections: Array<"hero" | "ngo"> }
> = {
  "13HkUBNODSr_IaAoTwlmHmCE3DSolShKm": {
    tag: "Lawizer",
    title: "Innovating Legal & Financial Solutions",
    sections: ["hero"],
  },
  "1-_dOqZ_EZczG2jxtSQDx4ZB_mIrh5cv_": {
    tag: "Client Business",
    title: "Raising Fitness — Registered with Lawizer",
    caption: "Empowering entrepreneurs to launch legally with zero legal fee burden.",
    sections: ["hero", "ngo"],
  },
  "14wfFGh91tSdfTZ3sU8WEpYC0wM7TiMQl": {
    tag: "Startup Legal",
    title: "Client Studio Incorporation & Compliance",
    sections: ["hero"],
  },
  "1F-hDTiod4WKVru734JfvaCnyhWvBmtoq": {
    tag: "500+ Trees Planted",
    title: "Green Plantation Drives",
    caption: "Founder Sagnik Bhattacharya personally planting saplings on the ground.",
    sections: ["hero", "ngo"],
  },
  "1qjefcdi8YnMWgcrBahEgdyPuZPzhWO4k": {
    tag: "200+ Students Schooled",
    title: "Education & Book Distribution",
    caption: "Supporting classrooms, study materials, and schooling for young learners.",
    sections: ["hero", "ngo"],
  },
  "1_7Uf_V8jLOaXAJfxRs01xq5MPSH1FtZQ": {
    tag: "Founder-Led Volunteering",
    title: "Hands-On Classroom Mentorship",
    caption: "Spending time directly with students during community learning sessions.",
    sections: ["ngo"],
  },
  "1EyWrLRgW_jH7b1uy88fccCV6IJLrrT-0": {
    tag: "200+ Students · Video",
    title: "Notebook & Study Kit Distribution",
    caption: "Real moment on the ground distributing notebooks and study kits to children.",
    sections: ["hero", "ngo"],
  },
  "1EtTXfRrtBEI2c6lateiHiByMX2Jowq5R": {
    tag: "Community · Video",
    title: "NGO Field Moment",
    caption: "On-ground outreach with community children.",
    sections: ["ngo"],
  },
  "1hLGUjKvcAmmFD7NX9KmTV2ZWyEprVor7": {
    tag: "50+ NGO Events · Video",
    title: "Community Education Event",
    caption: "Sponsoring and participating directly in local NGO education drives.",
    sections: ["hero", "ngo"],
  },
  "1-vAS7wdVkaiPoFUzB-onC_dXC_33s8o3": {
    tag: "Classroom · Video",
    title: "Interactive Study Session",
    caption: "Teaching and mentoring students during NGO classroom visits.",
    sections: ["ngo"],
  },
  "1BWYSb7FoWsvOsyEsCFt10KYEaB2c4cYg": {
    tag: "Mentorship · Video",
    title: "Classroom Support Drive",
    caption: "Supporting learning and growth inside community classrooms.",
    sections: ["hero", "ngo"],
  },
};

// Skip only the standalone plain white logo and burst duplicates from the initial batch
const EXCLUDED_EXISTING_IDS = new Set([
  "1BqReyPFgLBrp9TmNAZHRS6naKoDCDL70", // standalone white logo
  "1qX6nCRAGroD2LOA454uB43YvQ_IggGN7",
  "1l83Kanl1SEScJqOGeyVV6M64D9QKuNK8",
  "1djOumTHkBut9MOXJ_yeLFDKVGq6jaswn",
  "1viUIPsJhA956L6twxbKR7LbcLjPa2ej5",
  "1kqzM20bi3tGNPMxaVmoZAoZFiIuHF0jE",
  "1E1nXofZPaQ2_JJ6lTxY3wm0Gqt8ZI9QW",
  "1KJTP1jxI9Wi5vDDdN1ogoW6eEOBBM7F_",
  "19d2lGAzkA4xRD7AjHYzDd_lpdGXENdDD",
  "1RTliOimrXRdteEDatY-Jh1egiayI0o8u",
  "10-EO6RXQhP3Ia7NhVlslgoW4_vmC8o2S",
  "1_r803_1JaS1rKBUAFojVXC6hTuujgkp0",
  "1E2VXP0e607wKhy2n8T4KZTrJwKQY1RBa",
  "1psXD8-04eOEPQfCZQm1cdbINL5MnuIbL",
  "1VIbfxQl5sP3EqADeKiiQucspZiU_GF7u",
  "1S7rU4OIdfKJETNzW0fRwT0pjXnlYJ0fY",
  "17dIlDsXJGU4FUllAtRkyb-_cxs4bNf0b",
  "1xdILyGq_EBiSBYXbTjdr-n0FAMK4XluU",
  "1g0dKVkjgw3ld-FzQKnPCG5xrXz5ZP0Bx",
  "1Gm_5iZvUbqqUYiAkNsPsxKraCEKd9xQ7",
  "11IYiFIYfdq_89udNynoCjnpuRUNpTffW",
  "1DZKRo11KxJUUE5JyiTac6SWuHJntYzzC",
  "1diwP9qWJPC130JrZLP9tEUDPrTBYUlyw",
  "1XUKX8Llw93olN1pBOS2376HEk8xR6MjO",
]);

function isUnsupportedDocument(fileName: string): boolean {
  return /\.(pdf|docx?|xlsx?|pptx?|zip|txt|csv)$/i.test(fileName);
}

function detectIsVideo(fileName: string, mimeOrIcon: string): boolean {
  return (
    mimeOrIcon.toLowerCase().includes("video") ||
    /\.(mp4|mov|m4v|webm|avi|mkv)$/i.test(fileName)
  );
}

function buildMediaItem(
  fileId: string,
  rawName: string,
  isVideo: boolean,
  fallbackIdx: number
): HeroGalleryImage {
  const known = KNOWN_FILE_META[fileId];
  const cleanName = rawName.replace(/\.[^/.]+$/, "") || `Lawizer Media ${fallbackIdx}`;
  return {
    id: fileId,
    src: `https://lh3.googleusercontent.com/d/${fileId}=w1400`,
    ...(isVideo
      ? {
          videoSrc: `https://drive.usercontent.google.com/download?id=${fileId}&export=download`,
          previewUrl: `https://drive.google.com/file/d/${fileId}/preview`,
        }
      : {}),
    mediaType: isVideo ? "video" : "image",
    alt: known ? `${known.title} — Lawizer` : `${cleanName} — Lawizer`,
    tag: known ? known.tag : isVideo ? "Lawizer · Video" : "Lawizer Work",
    title: known ? known.title : cleanName,
    ...(known?.caption ? { caption: known.caption } : {}),
  };
}

function matchesSection(
  fileId: string,
  rawName: string,
  section: "hero" | "ngo"
): boolean {
  const known = KNOWN_FILE_META[fileId];
  if (known) return known.sections.includes(section);

  // Any newly uploaded image or video in Drive automatically appears in Hero.
  // For NGO section, include new NGO-related uploads or any new video automatically.
  if (section === "hero") return true;
  return /ngo|tree|plant|student|school|kid|child|blood|relief|poverty|food|donat|charity|camp|video/i.test(
    rawName
  );
}

async function fetchViaDriveApi(
  folderId: string,
  apiKey: string,
  section: "hero" | "ngo"
): Promise<HeroGalleryImage[]> {
  const query = encodeURIComponent(
    `'${folderId}' in parents and (mimeType contains 'image/' or mimeType contains 'video/') and trashed = false`
  );
  const url = `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name,mimeType,createdTime)&orderBy=createdTime%20desc&pageSize=60&key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return [];

  const data = await res.json();
  const files: Array<{ id: string; name?: string; mimeType?: string }> = Array.isArray(data?.files)
    ? data.files
    : [];

  return files
    .filter((file) => {
      const name = file.name || "";
      return (
        !EXCLUDED_EXISTING_IDS.has(file.id) &&
        !isUnsupportedDocument(name) &&
        matchesSection(file.id, name, section)
      );
    })
    .map((file, idx) =>
      buildMediaItem(
        file.id,
        file.name || `Lawizer Media ${idx + 1}`,
        detectIsVideo(file.name || "", file.mimeType || ""),
        idx + 1
      )
    );
}

async function fetchViaPublicFolderEmbed(
  folderId: string,
  section: "hero" | "ngo"
): Promise<HeroGalleryImage[]> {
  const url = `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#grid`;
  const res = await fetch(url, {
    cache: "no-store",
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; LawizerGallery/1.0)",
    },
  });
  if (!res.ok) return [];

  const html = await res.text();
  const items: HeroGalleryImage[] = [];
  const seen = new Set<string>();

  const entryRegex =
    /id="entry-([a-zA-Z0-9_-]{10,})"[\s\S]*?<div class="flip-entry-list-icon"><img src="([^"]+)"[\s\S]*?<div class="flip-entry-title">([^<]+)<\/div>/g;
  let match: RegExpExecArray | null;
  while ((match = entryRegex.exec(html)) !== null) {
    const fileId = match[1];
    const iconUrl = match[2];
    const rawName = match[3].trim();

    if (seen.has(fileId) || EXCLUDED_EXISTING_IDS.has(fileId)) continue;
    seen.add(fileId);

    if (isUnsupportedDocument(rawName)) continue;
    if (!matchesSection(fileId, rawName, section)) continue;

    const isVideo = detectIsVideo(rawName, iconUrl);
    items.push(buildMediaItem(fileId, rawName, isVideo, items.length + 1));
  }

  // Newly uploaded items appear at the end in Drive's default sort; surface newest uploads near the front
  const newUploads = items.filter((item) => !KNOWN_FILE_META[item.id]);
  const curated = items.filter((item) => Boolean(KNOWN_FILE_META[item.id]));
  return [...newUploads.reverse(), ...curated];
}

export async function GET(req: NextRequest) {
  const sectionParam = req.nextUrl.searchParams.get("section");
  const section: "hero" | "ngo" = sectionParam === "ngo" ? "ngo" : "hero";

  const configuredLink =
    process.env.HERO_DRIVE_FOLDER_URL ||
    process.env.NEXT_PUBLIC_HERO_DRIVE_FOLDER_URL ||
    HERO_DRIVE_FOLDER_URL;

  const folderId = extractDriveFolderId(configuredLink);

  if (folderId) {
    try {
      const apiKey = process.env.GOOGLE_DRIVE_API_KEY;
      const driveItems = apiKey
        ? await fetchViaDriveApi(folderId, apiKey, section)
        : await fetchViaPublicFolderEmbed(folderId, section);

      if (driveItems.length > 0) {
        return NextResponse.json(
          {
            source: "drive",
            section,
            folderId,
            images: driveItems,
          },
          { headers: { "Cache-Control": "no-store, max-age=0" } }
        );
      }
    } catch (error) {
      console.error("[hero-gallery] Failed to load Google Drive media:", error);
    }
  }

  return NextResponse.json(
    {
      source: "fallback",
      section,
      folderId: folderId || null,
      images: section === "ngo" ? DEFAULT_NGO_DRIVE_ITEMS : DEFAULT_HERO_WORK_IMAGES,
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } }
  );
}
