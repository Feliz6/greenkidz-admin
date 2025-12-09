import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CategoryService } from '../../../services/category.service';
import { Category, CategoryFormData, PaginatedResponse } from '../../../models/category.model';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.scss']
})
export class CategoriesComponent implements OnInit {

  categories: Category[] = [];
  filteredCategories: Category[] = [];
  totalItems = 0;
  currentPage = 1;
  itemsPerPage : number = 0;
  
  showModal = false;
  editingCategory: Category | null = null;
  isSaving = false;
  isLoading = false;
  searchQuery = '';
  
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  
  totalPages = 0;
  pages: number[] = [];
  
  categoryForm: FormGroup;

  constructor(
    private categoryService: CategoryService,
    private fb: FormBuilder
  ) {
    this.categoryForm = this.fb.group({
      wording: ['', [Validators.required, Validators.minLength(2)]],
      description: ['']
    });
  }

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.isLoading = true;
    
    this.categoryService.getCategories(
      this.currentPage,
      this.itemsPerPage,
      this.searchQuery
    ).subscribe({
      next: (response: PaginatedResponse<Category>) => {
        this.categories = response.items;
        this.filteredCategories = [...response.items];
        this.totalItems = response.totalItems;
        this.currentPage = response.currentPage;
        this.itemsPerPage = response.itemsPerPage;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.isLoading = false;
        //alert('Erreur de chargement des catégories');
      }
    });
  }

  onSearch() {
    this.currentPage = 1;
    this.loadCategories();
  }

  resetSearch() {
    this.searchQuery = '';
    this.currentPage = 1;
    this.loadCategories();
  }

  openCreateModal() {
    this.editingCategory = null;
    this.selectedFile = null;
    this.previewUrl = null;
    this.categoryForm.reset({
      wording: '',
      description: ''
    });
    this.showModal = true;
  }

  editCategory(category: Category) {
    this.editingCategory = category;
    this.selectedFile = null;
    this.previewUrl = category.filePath; // affichage image existante
    this.categoryForm.patchValue({
      wording: category.wording,
      description: category.description || ''
    });
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.editingCategory = null;
    this.selectedFile = null;
    this.previewUrl = null;
    this.categoryForm.reset();
  }

  // gestion fichier uploade
  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      this.selectedFile = input.files[0];
      
      // creation preview local
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewUrl = e.target.result;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  // suppression fichier selectionne
  removeSelectedFile() {
    this.selectedFile = null;
    this.previewUrl = this.editingCategory?.filePath || null;
  }

  saveCategory() {
    if (this.categoryForm.invalid) {
      this.markFormGroupTouched(this.categoryForm);
      return;
    }

    // pour creation fichier obligatoire et pour modification non obligatoire
    if (!this.editingCategory && !this.selectedFile) {
      //alert('Veuillez sélectionner une image pour la catégorie');
      return;
    }

    this.isSaving = true;
    const formData: CategoryFormData = {
      wording: this.categoryForm.get('wording')?.value,
      description: this.categoryForm.get('description')?.value,
      file: this.selectedFile || undefined
    };

    if (this.editingCategory) {
      //ajout id pour la modification
      formData.id = this.editingCategory.id;
      
      this.categoryService.updateCategory(this.editingCategory.id, formData).subscribe({
        next: () => {
          this.loadCategories();
          this.closeModal();
          this.isSaving = false;
          //alert('Catégorie mise à jour avec succès !');
        },
        error: (error) => {
          console.error('Erreur:', error);
          this.isSaving = false;
          //alert('Erreur lors de la mise à jour');
        }
      });
    } else {
      
      this.categoryService.createCategory(formData).subscribe({
        next: () => {
          this.loadCategories();
          this.closeModal();
          this.isSaving = false;
          //('Catégorie créée avec succès !');
        },
        error: (error) => {
          console.error('Erreur:', error);
          this.isSaving = false;
          //alert('Erreur lors de la création');
        }
      });
    }
  }

  deleteCategory(category: Category) {
    if (confirm(`Supprimer la catégorie "${category.wording}" ?`)) {
      this.categoryService.deleteCategory(category.id).subscribe({
        next: () => {
          this.loadCategories();
          //alert('Catégorie supprimée !');
        },
        error: (error) => {
          console.error('Erreur:', error);
          //alert('Erreur lors de la suppression');
        }
      });
    }
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  hasSubCategories(category: Category): boolean {
    return category.subCategories && category.subCategories.length > 0;
  }

  totalSubCategories(): number {
    return this.filteredCategories.reduce((total, category) => 
      total + (category.subCategories?.length || 0), 0);
  }

  getVisiblePages(): number[] {
    const visiblePages = 5;
    const half = Math.floor(visiblePages / 2);
    let start = Math.max(1, this.currentPage - half);
    let end = Math.min(this.totalPages, start + visiblePages - 1);
    
    if (end - start + 1 < visiblePages) {
      start = Math.max(1, end - visiblePages + 1);
    }
    
    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }

  applyFilters() {
    if (!this.searchQuery || this.searchQuery.trim() === '') {
      this.filteredCategories = [...this.categories];
      return;
    }
    
    const query = this.searchQuery.toLowerCase().trim();
    this.filteredCategories = this.categories.filter(category => {
      const matchesName = category.wording.toLowerCase().includes(query);
      const matchesDescription = category.description?.toLowerCase().includes(query) || false;
      return matchesName || matchesDescription;
    });
  }

  get min() {
    return Math.min;
  }

  handleImageError(event: Event, category: Category) {
    const img = event.target as HTMLImageElement;
    img.src = `https://via.placeholder.com/400x200/3b82f6/ffffff?text=${encodeURIComponent(category.wording)}`;
  }

  getShortId(category: Category): string {
    if (!category.id) return 'N/A';
    return category.id.length > 8 ? `${category.id.substring(0, 8)}...` : category.id;
  }

  getDisplayRange(): { start: number, end: number } {
    const start = (this.currentPage - 1) * this.itemsPerPage + 1;
    const end = Math.min(this.currentPage * this.itemsPerPage, this.totalItems);
    return { start, end };
  }

  // recup texte du upload
  getFileInputLabel(): string {
    if (this.selectedFile) {
      return this.selectedFile.name;
    } else if (this.editingCategory) {
      return 'Cliquez pour changer l\'image (optionnel)';
    } else {
      return 'Sélectionnez une image *';
    }
  }
}