import { Injectable, inject, signal } from "@angular/core";
import { Product } from "./product.model";
import { HttpClient } from "@angular/common/http";
import { catchError, EMPTY, Observable, of, tap } from "rxjs";

@Injectable({
    providedIn: "root"
}) export class ProductsService {

    private readonly http = inject(HttpClient);
    private readonly path = "/api/products";
    
    private readonly _products = signal<Product[]>([]);

    public readonly products = this._products.asReadonly();

    public get(): Observable<Product[]> {
        return this.http.get<Product[]>(this.path).pipe(
            catchError((error) => {
                console.error('Get products failed', error);
                return EMPTY;
            }),
            tap((products) => this._products.set(products)),
        );
    }

    public create(product: Product): Observable<Product> {
        return this.http.post<Product>(this.path, product).pipe(
            catchError(() => {
                console.error('Update product failed');
                return EMPTY;
            }),
            tap((updatedProduct: Product) => this._products.update(products => [updatedProduct, ...products])),
        );
    }

    public update(product: Product): Observable<Product> {
        return this.http.put<Product>(`${this.path}/${product.id}`, product).pipe(
            catchError(() => {
                console.error('Update product failed');
                return EMPTY;
            }),
            tap((updatedProduct: Product) => this._products.update(products => {
                return products.map(p => p.id === updatedProduct.id ? updatedProduct : p)
            })),
        );
    }

    public delete(productId: number): Observable<boolean> {
        return this.http.delete<boolean>(`${this.path}/${productId}`).pipe(
            catchError(() => {
                console.error('Delete product failed');
                return EMPTY;
            }),
            tap(() => this._products.update(products => products.filter(product => product.id !== productId))),
        );
    }
}