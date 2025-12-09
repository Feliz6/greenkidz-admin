import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Category, CategoryResponse, CategoryFormData, PaginatedResponse } from '../models/category.model';
import { API_BASE_URL } from '../constants/api';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private endpoint = 'categories';
  private baseUrl = API_BASE_URL;

  constructor(private http: HttpClient) {}

  getCategories(
    page: number = 1,
    itemsPerPage: number = 10,
    wording?: string
  ): Observable<PaginatedResponse<Category>> {
    
    const params: any = {
      page: page.toString()
    };
    
    if (itemsPerPage) {
      params.itemsPerPage = itemsPerPage.toString();
    }
    
    if (wording && wording.trim() !== '') {
      params.wording = wording.trim();
    }

    return this.http.get<CategoryResponse>(`${this.baseUrl}/${this.endpoint}`, { params })
      .pipe(
        map(response => ({
          items: response['hydra:member'],
          totalItems: response['hydra:totalItems'],
          currentPage: page,
          itemsPerPage: itemsPerPage
        }))
      );
  }

  getCategory(id: string): Observable<Category> {
    return this.http.get<Category>(`${this.baseUrl}/${this.endpoint}/${id}`);
  }

  createCategory(categoryData: CategoryFormData): Observable<Category> {
    const formData = this.createFormData(categoryData);
    return this.http.post<Category>(`${this.baseUrl}/${this.endpoint}`, formData);
  }

  updateCategory(id: string, categoryData: CategoryFormData): Observable<Category> {
    const formData = this.createFormData(categoryData);
    return this.http.post<Category>(`${this.baseUrl}/${this.endpoint}/${id}`, formData);
  }

  deleteCategory(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${this.endpoint}/${id}`);
  }

  searchCategories(query: string, page: number = 1): Observable<PaginatedResponse<Category>> {
    return this.getCategories(page, 10, query);
  }

  // ajout d un form data pour upload de fichier
  private createFormData(data: CategoryFormData): FormData {
    const formData = new FormData();
    formData.append('wording', data.wording);

    if (data.file) {
      formData.append('file', data.file, data.file.name);
    }
    
    if (data.description) {
      formData.append('description', data.description);
    }
    
    if (data.id) {
      formData.append('id', data.id);
    }
    
    return formData;
  }
}