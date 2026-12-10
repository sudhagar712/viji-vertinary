import clinicThumb from "@/assets/video-clinic.jpg";
import appThumb from "@/assets/video-app.jpg";
import ledgerThumb from "@/assets/video-ledger.jpg";
import farmThumb from "@/assets/video-farm.jpg";
import v1 from "@/assets/videos/v1.mp4";
import v2 from "@/assets/videos/v2.mp4";
import v3 from "@/assets/videos/v3.mp4";
import v4 from "@/assets/videos/v4.mp4";

export const DEVELOPER_PROFILE_URL =
  "https://play.google.com/store/apps/dev?id=7617286356493197451";
export const DEVELOPER_ID = "7617286356493197451";

export const contact = {
  location: "Puducherry, 605001, India",
  admin: "admin@vigevetlabs.xyz",
  support: "vige.vet@live.com",
  phone: "+91 99656 69509",
  phoneHref: "tel:+919965669509",
};

export const whatsapp = {
  number: "+91 99656 69509",
  cleanNumber: "919965669509",
  defaultMessage:
    "Hello Dr. Vijayakumar, I would like to enquire about Vige.Dr veterinary services and applications.",
  href: "https://wa.me/919965669509?text=Hello%20Dr.%20Vijayakumar%2C%20I%20would%20like%20to%20enquire%20about%20Vige.Dr%20veterinary%20services%20and%20applications.",
};

export const instagram = {
  handle: "@vige.dr",
  href: "https://www.instagram.com/vige.dr/",
};

export type VideoPost = {
  title: string;
  tag: string;
  duration: string;
  thumbnail: string;
  /** YouTube video id, e.g. "dQw4w9WgXcQ". Leave empty to use local video. */
  youtubeId?: string;
  /** Local MP4 video file */
  videoSrc?: string;
};

export const videos: VideoPost[] = [
  {
    title: "Digital health records, right at the exam table",
    tag: "Clinic",
    duration: "2:14",
    thumbnail: clinicThumb,
    videoSrc: v1,
    youtubeId: "",
  },
  {
    title: "Register your pet in under a minute",
    tag: "Android App",
    duration: "1:38",
    thumbnail: appThumb,
    videoSrc: v2,
    youtubeId: "",
  },
  {
    title: "Why Hedera Hashgraph keeps records tamper-proof",
    tag: "Web3",
    duration: "3:05",
    thumbnail: ledgerThumb,
    videoSrc: v3,
    youtubeId: "",
  },
  {
    title: "Livestock care, logged from the field",
    tag: "Field",
    duration: "2:47",
    thumbnail: farmThumb,
    videoSrc: v4,
    youtubeId: "",
  },
];
