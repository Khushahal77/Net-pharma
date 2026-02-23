import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface OrderItemRequest {
    productId: number;
    quantity: number;
}

export interface PlaceOrderRequest {
    items: OrderItemRequest[];
}

export interface PlaceOrderResponse {
    orderId: number;
    total: number;
    status: string;
    items: number;
}

export interface OrderItemDetail {
    productId: number;
    productName: string;
    quantity: number;
    unitPrice: number;
}

export interface OrderResponse {
    id: number;
    date: string;
    total: number;
    status: string;
    items: OrderItemDetail[];
}

@Injectable({ providedIn: 'root' })
export class OrderService {
    private readonly apiUrl = `${environment.apiUrl}/orders`;

    constructor(private http: HttpClient) { }

    placeOrder(items: OrderItemRequest[]): Observable<PlaceOrderResponse> {
        return this.http.post<PlaceOrderResponse>(this.apiUrl, { items });
    }

    getMyOrders(): Observable<OrderResponse[]> {
        return this.http.get<OrderResponse[]>(this.apiUrl);
    }
}
