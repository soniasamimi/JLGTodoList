import { Component, OnDestroy, OnInit } from '@angular/core';
import { BsModalService } from 'ngx-bootstrap/modal';
import { ToDoDetailComponent } from '../detail';
import { ToDoListItem } from '../models';
import { ToDoService } from '../services';
import { Subscription } from 'rxjs';
import { DatePipe } from '@angular/common';

@Component({
    selector: 'app-todo-list',
    templateUrl: './todo-list-component.html',
    imports: [
        DatePipe
    ],
    providers: [
        BsModalService,
        ToDoService
    ]
})
export class ToDoListComponent implements OnInit, OnDestroy {
    items: ToDoListItem[] = [];
    subscription = new Subscription();

    constructor(private modalService: BsModalService,
        private service: ToDoService) { }


    ngOnInit(): void {
        this.load();
    }

    ngOnDestroy(): void {
        this.subscription.unsubscribe();
    }

    load(): void {
        this.subscription.add(this.service.list().subscribe(res => {
            this.items = res;
        }));
    }

    add(): void {
        const ref = this.modalService.show(ToDoDetailComponent, {
            keyboard: false
        })
        ref.onHide?.subscribe(() => {
            if (!ref.content?.cancelled) {
                this.load();
            }
        });
    }

    deleteItem(item: ToDoListItem): void {
        if (confirm('Are you sure?')) {
            this.subscription.add(this.service.delete(item.id).subscribe(res => {
                if (res) {
                    const index = this.items.indexOf(item);
                    this.items.splice(index, 1);
                }
            }));
        }
    }
}