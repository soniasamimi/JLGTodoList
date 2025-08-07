import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ToDoListItem, ToDoSaveRequest } from '../models';

@Injectable()
export class ToDoService {
    private baseUrl: string;

    constructor(private http: HttpClient) {
        this.baseUrl = environment.apiUrl;
    }

    list(): Observable<ToDoListItem[]> {
        return this.http.get<ToDoListItem[]>(`${this.baseUrl}/todo`);
    }

    save(request: ToDoSaveRequest): Observable<number> {
        return this.http.post<number>(`${this.baseUrl}/todo`, request);
    }

    delete(id: number): Observable<boolean> {
        return this.http.delete<boolean>(`${this.baseUrl}/todo/${id}`);
    }
}
