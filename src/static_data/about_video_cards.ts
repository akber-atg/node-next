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
    src: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoId: "dQw4w9WgXcQ",
    title: "Never Gonna Give You Up",
    alt: "Classic internet prank music video",
  },
  {
    id: "2",
    src: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    videoId: "jNQXAC9IVRw",
    title: "Me at the zoo",
    alt: "The very first video uploaded to YouTube",
  },
  {
    id: "3",
    src: "https://www.youtube.com/watch?v=_OBlgSz8sSM",
    videoId: "_OBlgSz8sSM",
    title: "Charlie Bit My Finger",
    alt: "Classic funny viral brothers clip",
  },
  {
    id: "4",
    src: "https://www.youtube.com/watch?v=kfVsfOSbJY0",
    videoId: "kfVsfOSbJY0",
    title: "Friday Throwback",
    alt: "Viral internet pop song throwback",
  },
  {
    id: "5",
    src: "https://www.youtube.com/watch?v=QH2-TGUlwu4",
    videoId: "QH2-TGUlwu4",
    title: "Nyan Cat",
    alt: "Original Nyan Cat looping meme video",
  },
  {
    id: "6",
    src: "https://www.youtube.com/watch?v=oavMtUWDBTM",
    videoId: "oavMtUWDBTM",
    title: "Trololo Song",
    alt: "Classic smiling singer meme video",
  },
];
