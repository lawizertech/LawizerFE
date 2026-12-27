export interface HeroGalleryImage {
  id: string;
  src: string;
  videoSrc?: string;
  previewUrl?: string;
  mediaType: "image" | "video";
  alt: string;
  tag: string;
  title: string;
  caption?: string;
}

/**
 * Shared Google Drive folder for Lawizer photos & videos.
 * Any photo or video uploaded here is fetched dynamically and reflected immediately.
 */
export const HERO_DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1pyDdzFuFpQICXdqY4lXnML3_RA23VB4w";

function driveThumb(id: string) {
  return `https://lh3.googleusercontent.com/d/${id}=w1400`;
}

function driveVideoStream(id: string) {
  return `https://drive.usercontent.google.com/download?id=${id}&export=download`;
}

function drivePreview(id: string) {
  return `https://drive.google.com/file/d/${id}/preview`;
}

/**
 * Initial Drive-backed items used while the live /api/hero-gallery feed refreshes.
 * All URLs point directly to verified assets inside the shared Google Drive folder.
 */
export const DEFAULT_HERO_WORK_IMAGES: HeroGalleryImage[] = [
  {
    id: "13HkUBNODSr_IaAoTwlmHmCE3DSolShKm",
    src: driveThumb("13HkUBNODSr_IaAoTwlmHmCE3DSolShKm"),
    mediaType: "image",
    alt: "Lawizer — Innovating Legal & Financial Solutions",
    tag: "Lawizer",
    title: "Innovating Legal & Financial Solutions",
  },
  {
    id: "1-_dOqZ_EZczG2jxtSQDx4ZB_mIrh5cv_",
    src: driveThumb("1-_dOqZ_EZczG2jxtSQDx4ZB_mIrh5cv_"),
    mediaType: "image",
    alt: "Raising Fitness — Client business registered with Lawizer",
    tag: "Client Business",
    title: "Raising Fitness — Registered with Lawizer",
  },
  {
    id: "1EyWrLRgW_jH7b1uy88fccCV6IJLrrT-0",
    src: driveThumb("1EyWrLRgW_jH7b1uy88fccCV6IJLrrT-0"),
    videoSrc: driveVideoStream("1EyWrLRgW_jH7b1uy88fccCV6IJLrrT-0"),
    previewUrl: drivePreview("1EyWrLRgW_jH7b1uy88fccCV6IJLrrT-0"),
    mediaType: "video",
    alt: "Lawizer community & students outreach video",
    tag: "Field Video",
    title: "On-Ground Community Outreach",
  },
  {
    id: "1F-hDTiod4WKVru734JfvaCnyhWvBmtoq",
    src: driveThumb("1F-hDTiod4WKVru734JfvaCnyhWvBmtoq"),
    mediaType: "image",
    alt: "Founder Sagnik planting saplings during 500+ trees drive",
    tag: "NGO Impact",
    title: "500+ Trees Plantation Drive",
  },
  {
    id: "1qjefcdi8YnMWgcrBahEgdyPuZPzhWO4k",
    src: driveThumb("1qjefcdi8YnMWgcrBahEgdyPuZPzhWO4k"),
    mediaType: "image",
    alt: "Lawizer 200+ students schooled & education support",
    tag: "NGO Education",
    title: "200+ Students Schooled Initiative",
  },
];

export const DEFAULT_NGO_DRIVE_ITEMS: HeroGalleryImage[] = [
  {
    id: "1F-hDTiod4WKVru734JfvaCnyhWvBmtoq",
    src: driveThumb("1F-hDTiod4WKVru734JfvaCnyhWvBmtoq"),
    mediaType: "image",
    alt: "Lawizer founder Sagnik planting a tree during the 500+ trees plantation drive",
    tag: "500+ Trees Planted",
    title: "Green Plantation Drives",
    caption: "Founder Sagnik Bhattacharya personally planting saplings on the ground.",
  },
  {
    id: "1EyWrLRgW_jH7b1uy88fccCV6IJLrrT-0",
    src: driveThumb("1EyWrLRgW_jH7b1uy88fccCV6IJLrrT-0"),
    videoSrc: driveVideoStream("1EyWrLRgW_jH7b1uy88fccCV6IJLrrT-0"),
    previewUrl: drivePreview("1EyWrLRgW_jH7b1uy88fccCV6IJLrrT-0"),
    mediaType: "video",
    alt: "Students receiving notebooks and books during NGO school drive",
    tag: "200+ Students · Video",
    title: "Notebook & Study Kit Distribution",
    caption: "Real moment on the ground distributing notebooks and study kits to children.",
  },
  {
    id: "1qjefcdi8YnMWgcrBahEgdyPuZPzhWO4k",
    src: driveThumb("1qjefcdi8YnMWgcrBahEgdyPuZPzhWO4k"),
    mediaType: "image",
    alt: "Sagnik standing with school children holding notebooks and learning kits",
    tag: "200+ Students Schooled",
    title: "Education & Book Distribution",
    caption: "Supporting classrooms, study materials, and schooling for young learners.",
  },
  {
    id: "1hLGUjKvcAmmFD7NX9KmTV2ZWyEprVor7",
    src: driveThumb("1hLGUjKvcAmmFD7NX9KmTV2ZWyEprVor7"),
    videoSrc: driveVideoStream("1hLGUjKvcAmmFD7NX9KmTV2ZWyEprVor7"),
    previewUrl: drivePreview("1hLGUjKvcAmmFD7NX9KmTV2ZWyEprVor7"),
    mediaType: "video",
    alt: "NGO event supporting children education",
    tag: "50+ NGO Events · Video",
    title: "Community Education Event",
    caption: "Sponsoring and participating directly in local NGO education drives.",
  },
  {
    id: "1_7Uf_V8jLOaXAJfxRs01xq5MPSH1FtZQ",
    src: driveThumb("1_7Uf_V8jLOaXAJfxRs01xq5MPSH1FtZQ"),
    mediaType: "image",
    alt: "Sagnik mentoring and teaching school students inside a community classroom",
    tag: "Founder-Led Volunteering",
    title: "Hands-On Classroom Mentorship",
    caption: "Spending time directly with students during community learning sessions.",
  },
  {
    id: "1-vAS7wdVkaiPoFUzB-onC_dXC_33s8o3",
    src: driveThumb("1-vAS7wdVkaiPoFUzB-onC_dXC_33s8o3"),
    videoSrc: driveVideoStream("1-vAS7wdVkaiPoFUzB-onC_dXC_33s8o3"),
    previewUrl: drivePreview("1-vAS7wdVkaiPoFUzB-onC_dXC_33s8o3"),
    mediaType: "video",
    alt: "Classroom study and mentoring session with students",
    tag: "Classroom · Video",
    title: "Interactive Study Session",
    caption: "Teaching and mentoring students during NGO classroom visits.",
  },
  {
    id: "1-_dOqZ_EZczG2jxtSQDx4ZB_mIrh5cv_",
    src: driveThumb("1-_dOqZ_EZczG2jxtSQDx4ZB_mIrh5cv_"),
    mediaType: "image",
    alt: "Raising Fitness business supported by Lawizer pro bono legal incorporation",
    tag: "50+ Free Startups",
    title: "Businesses Started With ₹0 Legal Fees",
    caption: "Empowering entrepreneurs to launch legally with zero legal fee burden.",
  },
];

/**
 * Extracts a Google Drive folder ID from either a full Drive folder URL or raw ID.
 */
export function extractDriveFolderId(input: string | undefined | null): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  const folderMatch = trimmed.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (folderMatch?.[1]) return folderMatch[1];

  const idParamMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (idParamMatch?.[1]) return idParamMatch[1];

  if (/^[a-zA-Z0-9_-]{10,}$/.test(trimmed)) return trimmed;
  return null;
}
