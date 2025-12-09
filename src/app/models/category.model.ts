export interface Category {
  '@id': string;
  '@type': string;
  id: string;
  wording: string;
  filePath: string;
  description?: string;
  subCategories: SubCategory[];
}

export interface SubCategory {
  '@id': string;
  '@type': string;
  id: string;
  wording: string;
}

export interface CategoryResponse {
  '@context': string;
  '@id': string;
  '@type': string;
  'hydra:totalItems': number;
  'hydra:member': Category[];
  'hydra:search'?: any;
}


export interface CategoryFormData {
  id?: string;
  wording: string;
  file?: File;
  description?: string;
}


export interface CategoryApiData {
  wording: string;
  file?: File;
  description?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
}