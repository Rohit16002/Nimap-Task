import { Component, OnInit } from '@angular/core';
import { CategoryService } from '../services/category.service';

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {
  categories: any[] = [];
  newCategory: string = '';

  constructor(private categoryService: CategoryService) {}

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (data: any) => this.categories = Array.isArray(data) ? data : (data.data || []),
      error: (err) => {
        console.error('Error loading categories:', err);
        this.categories = [];
      }
    });
  }

  addCategory() {
    if (this.newCategory.trim()) {
      this.categoryService.createCategory({ name: this.newCategory }).subscribe({
        next: (category) => {
          this.newCategory = '';
          // push new category to array to update table instantly
          this.categories.push(category);
        },
        error: (err) => console.error('Error adding category:', err)
      });
    }
  }

  updateCategory(cat: any) {
    this.categoryService.updateCategory(cat.id, { name: cat.name }).subscribe({
      next: (updated) => {
        // optionally update in-place
        const index = this.categories.findIndex(c => c.id === cat.id);
        if (index > -1) this.categories[index] = updated;
      },
      error: (err) => console.error('Error updating category:', err)
    });
  }

  deleteCategory(id: number) {
    this.categoryService.deleteCategory(id).subscribe({
      next: () => {
        this.categories = this.categories.filter(c => c.id !== id);
      },
      error: (err) => console.error('Error deleting category:', err)
    });
  }
}
