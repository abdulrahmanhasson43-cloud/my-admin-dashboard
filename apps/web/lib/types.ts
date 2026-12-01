export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  location: string;
  role: string;
  area: string;
  summary: string;
  description: string;
  palette: string[];
  coverUrl: string | null;
  gallery: string[];
  sortOrder: number;
}
