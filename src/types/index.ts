export type SiteInfo = {
  siteName: string;
  tagline?: string;
  favicon?: string | null;
  email?: string;
  phone?: string;
  address?: string;
  social?: { facebook?: string; instagram?: string; linkedin?: string; x?: string; youtube?: string };
  seoTitle?: string;
  seoDescription?: string;
};

export type CurrentLogo = {
  id: string;
  name: string;
  alt: string;
  logo: string | null;
  logoIcon: string | null;
};

export type AnnouncementData = {
  text: string;
  linkText?: string;
  linkUrl?: string;
  openInNewTab?: boolean;
  dismissible?: boolean;
  bgColor?: string;
  textColor?: string;
  updatedAt?: string;
};

export interface Announcement {
  text: string;
  linkUrl?: string | null;
  linkLabel?: string | null;
  backgroundColor: string;
  textColor: string;
  isActive?: boolean;
  dismissible: boolean;
  // Increases when the message is saved, so a closed bar comes back for the new message
  version: number;
}