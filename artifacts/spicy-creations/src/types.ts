export interface GalleryImage {
  id: string;
  src: string;
  caption?: string;
}

export interface Designer {
  id: string;
  name: string;
  nameAr?: string;
  bio?: string;
  bioAr?: string;
  profilePhoto?: string;
  images: GalleryImage[];
  createdAt: number;
}

export interface AdminState {
  isAuthenticated: boolean;
}
