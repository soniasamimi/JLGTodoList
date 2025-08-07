import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { of } from 'rxjs';
import { ToDoService } from '../services';
import { ToDoDetailComponent } from './todo-detail.component';
import { provideHttpClient } from '@angular/common/http';
import { ToDoSaveRequest } from '../models';

describe('ToDoDetailComponent', () => {
    let component: ToDoDetailComponent;
    let fixture: ComponentFixture<ToDoDetailComponent>;
    let mockModalRef: jasmine.SpyObj<BsModalRef>;
    let mockService: jasmine.SpyObj<ToDoService>;

    beforeEach(async () => {
        mockModalRef = jasmine.createSpyObj<BsModalRef>('BsModalRef', ['hide']);
        mockService = jasmine.createSpyObj<ToDoService>('ToDoService', ['save']);

        await TestBed.configureTestingModule({
            imports: [
                ReactiveFormsModule,
                ToDoDetailComponent
            ],
            providers: [
                FormBuilder,
                provideHttpClient(),
                provideHttpClientTesting(),
                { provide: BsModalRef, useValue: mockModalRef }
            ]
        }).overrideProvider(ToDoService, { useValue: mockService }).compileComponents();

        fixture = TestBed.createComponent(ToDoDetailComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the component and form', () => {
        expect(component).toBeTruthy();
        expect(component.form).toBeTruthy();
        expect(component.form.controls['title']).toBeTruthy();
    });

    it('should invalidate the form if title is missing', () => {
        component.form.setValue({ title: null, dueDate: null, done: false });
        expect(component.form.valid).toBeFalse();
    });

    it('should close the modal and set cancelled to true on close()', () => {
        component.close();
        expect(component.cancelled).toBeTrue();
        expect(mockModalRef.hide).toHaveBeenCalled();
    });

    it('should call save() on ToDoService and close modal on success', () => {
        component.form.setValue({ title: 'Test Task', dueDate: new Date('2025-08-06'), done: true })
        mockService.save.and.returnValue(of(1));

        debugger;

        component.save();

        expect(mockService.save).toHaveBeenCalledWith({
            title: 'Test Task',
            dueDate: new Date('2025-08-06'),
            done: true
        } as ToDoSaveRequest);
        expect(mockModalRef.hide).toHaveBeenCalled();
    });
});
