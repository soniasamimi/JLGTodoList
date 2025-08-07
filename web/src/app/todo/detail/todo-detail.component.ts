import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BsModalRef } from 'ngx-bootstrap/modal';
import { ToDoService } from '../services';
import { ToDoSaveRequest } from '../models';
import { Subscription } from 'rxjs';

interface TaskForm {
    title: FormControl<string | null>;
    dueDate: FormControl<Date | null>;
    done: FormControl<boolean>;
}

@Component({
    selector: 'app-todo-detail',
    templateUrl: './todo-detail.component.html',
    imports: [
        ReactiveFormsModule
    ],
    providers: [
        ToDoService
    ]
})
export class ToDoDetailComponent implements OnInit, OnDestroy {
    form!: FormGroup<TaskForm>;
    cancelled = false;
    subscription = new Subscription();

    constructor(private bsModalRef: BsModalRef,
        private formBuilder: FormBuilder,
        private toDoService: ToDoService) { }

    ngOnInit(): void {
        this.createForm();
    }

    ngOnDestroy(): void {
        this.subscription.unsubscribe();
    }

    createForm(): void {
        this.form = this.formBuilder.group<TaskForm>({
            title: new FormControl<string | null>(null, [Validators.required]),
            dueDate: new FormControl<Date | null>(null),
            done: new FormControl<boolean>(false, { nonNullable: true })
        });
    }

    close(): void {
        this.cancelled = true;
        this.bsModalRef.hide();
    }

    save(): void {
        const request: ToDoSaveRequest = {
            title: this.form.value.title!,
            dueDate: this.form.value.dueDate,
            done: this.form.value.done || false
        };

        this.subscription.add(this.toDoService.save(request).subscribe(() => {
            this.bsModalRef.hide();
        }));
    }
}