import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { CategoryService } from '../services/category.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  products: any[] = [];      // always initialized as array
  categories: any[] = [];

  newProductName: string = '';
  newProductCategoryId: number | null = null;

  page: number = 1;
  pageSize: number = 5;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService  // added CategoryService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  // Load paginated products
  loadProducts() {
    this.productService.getProductsPaginated(this.page, this.pageSize)
      .subscribe({
        next: (data: any) => {
          this.products = Array.isArray(data) ? data : (data.data || []);
        },
        error: (err) => {
          console.error('Error loading products:', err);
          this.products = [];
        }
      });
  }

  // Load categories from CategoryService
  loadCategories() {
    this.categoryService.getCategories()
      .subscribe({
        next: (data: any) => {
          this.categories = Array.isArray(data) ? data : (data.data || []);
        },
        error: (err) => {
          console.error('Error loading categories:', err);
          this.categories = [];
        }
      });
  }

  // Add new product
  addProduct() {
    if (this.newProductName && this.newProductCategoryId != null) {
      this.productService.createProduct({
        name: this.newProductName,
        categoryId: this.newProductCategoryId
      }).subscribe({
        next: (product) => {
          // reset form
          this.newProductName = '';
          this.newProductCategoryId = null;
          // instantly add product to table
          this.products.push(product);
        },
        error: (err) => console.error('Error adding product:', err)
      });
    }
  }

  // Delete product
  deleteProduct(id: number) {
    this.productService.deleteProduct(id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== id);
      },
      error: (err) => console.error('Error deleting product:', err)
    });
  }

  // Pagination
  nextPage() {
    this.page++;
    this.loadProducts();
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.loadProducts();
    }
  }
}
