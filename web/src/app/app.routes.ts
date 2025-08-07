import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'todo',
        loadComponent: () => import('./todo/list/todo-list-component').then(c => c.ToDoListComponent)
    },
    {
        path: '**',
        redirectTo: 'todo'
    }
];
