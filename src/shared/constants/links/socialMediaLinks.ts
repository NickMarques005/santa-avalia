import { IconType } from "react-icons";
import { SOCIAL_MEDIA_APP_URLS } from "../url/social-media/socialMediaUrls";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTiktok,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa6";

interface SocialMediaLink {
  name: string;
  icon: IconType;
  url: string;
}
export const socialMediaLinkGroup: SocialMediaLink[] = [
  {
    name: "Facebook",
    icon: FaFacebook,
    url: SOCIAL_MEDIA_APP_URLS.FACEBOOK,
  },
  {
    name: "Twitter",
    icon: FaTwitter,
    url: SOCIAL_MEDIA_APP_URLS.TWITTER,
  },
  {
    name: "Youtube",
    icon: FaYoutube,
    url: SOCIAL_MEDIA_APP_URLS.YOUTUBE,
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    url: SOCIAL_MEDIA_APP_URLS.INSTAGRAM,
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
    url: SOCIAL_MEDIA_APP_URLS.LINKEDIN,
  },
  {
    name: "TikTok",
    icon: FaTiktok,
    url: SOCIAL_MEDIA_APP_URLS.TIKTOK,
  },
];
