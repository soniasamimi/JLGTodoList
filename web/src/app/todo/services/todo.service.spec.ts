import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { ToDoListItem, ToDoSaveRequest } from '../models';
import { ToDoService } from './todo.service';

describe('ToDoService', () => {
    let service: ToDoService;
    let httpMock: HttpTestingController;
    const baseUrl = environment.apiUrl;

    beforeEach(() => {
        TestBed.configureTestingModule({

            providers: [
                provideHttpClient(),
                provideHttpClientTesting(),
                ToDoService
            ]
        });

        service = TestBed.inject(ToDoService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should fetch todo list', () => {
        const mockResponse: ToDoListItem[] = [
            {
                id: 1,
                title: 'Test 1',
                dueDate: new Date('2025-08-07'),
                done: false
            },
            {
                id: 2,
                title: 'Test 2',
                dueDate: new Date('2025-08-08'),
                done: true
            }
        ];

        service.list().subscribe(todos => {
            expect(todos.length).toBe(2);
            expect(todos).toEqual(mockResponse);
        });

        const req = httpMock.expectOne(`${baseUrl}/todo`);
        expect(req.request.method).toBe('GET');
        req.flush(mockResponse);
    });

    it('should save a todo item', () => {
        const request: ToDoSaveRequest = {
            title: 'New Task',
            dueDate: new Date('2025-08-10'),
            done: false
        };
        const res = 3;

        service.save(request).subscribe(response => {
            expect(response).toBe(res);
        });

        const req = httpMock.expectOne(`${baseUrl}/todo`);
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual(request);
        req.flush(res);
    });

    it('should delete a todo item', () => {
        const todoId = 5;

        service.delete(todoId).subscribe(response => {
            expect(response).toBeTrue();
        });

        const req = httpMock.expectOne(`${baseUrl}/todo/${todoId}`);
        expect(req.request.method).toBe('DELETE');
        req.flush(true);
    });
});
