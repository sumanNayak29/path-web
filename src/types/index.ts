export interface Play {
  id: number;
  title: string;
  image: string;
  year?: string;
  genre?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface InfoItem {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: React.ReactNode;
  gradient: string;
}
