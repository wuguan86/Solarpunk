export interface NavItem {
  text: string;
  href: string;
  description?: string;
  icon?: string; // URL to icon or internal identifier
  priceTag?: string; // Free/Paid status
}

export interface NavCategory {
  id: string;
  title: string;
  iconName: string;
  items: NavItem[];
}

export interface NavData {
  categories: NavCategory[];
}