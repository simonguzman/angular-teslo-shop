import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductsService } from '@products/services/products.service';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { PaginationComponent } from "@shared/components/pagination/pagination.component";
import { ProductTableComponent } from '@products/components/product-table/product-table.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'products-admin-page',
  imports: [PaginationComponent, ProductTableComponent, RouterLink],
  templateUrl: './products-admin-page.component.html',
})
export class ProductsAdminPageComponent {

  productsService = inject(ProductsService);
  PaginationService = inject(PaginationService)


  productsPerPage = signal(10)

  productsResource = rxResource({
    params: () => ({
      page: this.PaginationService.currentPage() - 1,
      limit: this.productsPerPage(),
    }),
    stream: ({ params }) => {
      return this.productsService.getProducts({
        offset: params.page * 9,
        limit: params.limit,
      });
    },
  })
 }
