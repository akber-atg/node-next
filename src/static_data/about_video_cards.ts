export interface GalleryItem {
  id: string;
  src: string; // YouTube watch URL
  videoId: string; // Used to auto-load the thumbnail
  title: string;
  alt: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "1",
    src: "https://www.youtube.com/watch?v=Dq_rvKW09Mc",
    videoId: "Dq_rvKW09Mc",
    title: "Asif Munir Son",
    alt: "Asif Munir Son",
  },
  {
    id: "2",
    src: "https://www.youtube.com/shorts/QBKcclYxTfU",
    videoId: "QBKcclYxTfU",
    title: "Pakistan Army's Atrocities",
    alt: "The very first video uploaded to YouTube",
  },
  {
    id: "3",
    src: "https://www.youtube.com/watch?v=IL24zkoMsKc",
    videoId: "IL24zkoMsKc",
    title: "US Senator",
    alt: "Classic funny viral brothers clip",
  },
  {
    id: "4",
    src: "https://www.youtube.com/shorts/xc7r0-YdO9E",
    videoId: "xc7r0-YdO9E",
    title: "ISI Chief - collateral damage",
    alt: "ISI Chief - collateral damage",
  },
  {
    id: "5",
    src: "https://www.youtube.com/watch?v=OvvzUUzUwM0",
    videoId: "OvvzUUzUwM0",
    title: "Army Chief - Corruption",
    alt: "Original Nyan Cat looping meme video",
  },
  {
    id: "6",
    src: "https://www.youtube.com/watch?v=7OsGsL_9pi0",
    videoId: "7OsGsL_9pi0",
    title: "Zardari's Corruption",
    alt: "Classic smiling singer meme video",
  },
];
