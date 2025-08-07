export interface ToDoListItem {
    id: number;
    title: string;
    dueDate: Date;
    done: boolean;
}

export interface ToDoSaveRequest {
    taskId?: number;
    title: string | null;
    dueDate?: Date | null;
    done: boolean;
}
