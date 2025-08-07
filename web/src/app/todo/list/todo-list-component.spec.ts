import { TestBed } from '@angular/core/testing';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ToDoService } from '../services';
import { of, Subject } from 'rxjs';
import { ToDoListItem } from '../models';
import { DatePipe } from '@angular/common';
import { ToDoListComponent } from './todo-list-component';
import { EventEmitter } from '@angular/core';

describe('ToDoListComponent', () => {
    let component: ToDoListComponent;
    let serviceSpy: jasmine.SpyObj<ToDoService>;
    let modalServiceSpy: jasmine.SpyObj<BsModalService>;

    const mockItems: ToDoListItem[] = [
        { id: 1, title: 'Task 1', dueDate: new Date('2025-08-07'), done: false },
        { id: 2, title: 'Task 2', dueDate: new Date('2025-08-08'), done: true }
    ];

    beforeEach(() => {
        serviceSpy = jasmine.createSpyObj('ToDoService', ['list', 'delete']);
        modalServiceSpy = jasmine.createSpyObj('BsModalService', ['show']);

        TestBed.configureTestingModule({
            providers: [
                DatePipe,
                { provide: ToDoService, useValue: serviceSpy },
                { provide: BsModalService, useValue: modalServiceSpy }
            ]
        });

        component = new ToDoListComponent(modalServiceSpy, serviceSpy);
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should load items on init', () => {
        serviceSpy.list.and.returnValue(of(mockItems));

        component.ngOnInit();

        expect(serviceSpy.list).toHaveBeenCalled();
        expect(component.items.length).toBe(2);
        expect(component.items).toEqual(mockItems);
    });

    it('should unsubscribe on destroy', () => {
        const unsubSpy = spyOn(component.subscription, 'unsubscribe');
        component.ngOnDestroy();
        expect(unsubSpy).toHaveBeenCalled();
    });

    it('should open modal and reload list if not cancelled', () => {
        const onHide = new EventEmitter<unknown>();
        const ref: Partial<BsModalRef> = {
            content: { cancelled: false },
            onHide: onHide
        };

        serviceSpy.list.and.returnValue(of(mockItems));
        modalServiceSpy.show.and.returnValue(ref as BsModalRef);

        component.add();
        onHide.emit();

        expect(modalServiceSpy.show).toHaveBeenCalled();
        expect(serviceSpy.list).toHaveBeenCalledTimes(1);
    });

    describe('deleteItem', () => {

        it('should delete item on confirmation', () => {
            spyOn(window, 'confirm').and.returnValue(true);
            serviceSpy.delete.and.returnValue(of(true));
            component.items = [...mockItems];

            const itemToDelete = mockItems[0];
            component.deleteItem(itemToDelete);

            expect(serviceSpy.delete).toHaveBeenCalledWith(itemToDelete.id);
            expect(component.items).not.toContain(itemToDelete);
            expect(component.items.length).toBe(1);
        });

        it('should not delete item if confirm is false', () => {
            spyOn(window, 'confirm').and.returnValue(false);
            component.items = [...mockItems];

            component.deleteItem(mockItems[0]);

            expect(serviceSpy.delete).not.toHaveBeenCalled();
            expect(component.items.length).toBe(2);
        });
    });
});
