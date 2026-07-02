import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { TaskItem, TaskCreateRequest, TaskUpdateRequest } from '../models/task.models';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private tasks: TaskItem[] = [
    { id: 1, title: 'Setup project', description: 'Initialize repo and structure', fromDate: '2026-06-01', toDate: '2026-06-05', statusId: 4 },
    { id: 2, title: 'Design database', description: 'Create ER diagram', fromDate: '2026-06-05', toDate: '2026-06-10', statusId: 3 },
    { id: 3, title: 'Build API', description: 'Implement endpoints', fromDate: '2026-06-10', toDate: '2026-06-20', statusId: 3 },
    { id: 4, title: 'Testing', description: '', fromDate: '2026-06-20', toDate: '2026-06-25', statusId: 2 },
  ];
  private nextId = 5;

  getByCriteria(title?: string, statusId?: number | string | null): Observable<TaskItem[]> {
    let result = this.tasks;
    if (title) result = result.filter(t => t.title.toLowerCase().includes(title.toLowerCase()));
    if (statusId !== null && statusId !== undefined && statusId !== '') {
      result = result.filter(t => Number(t.statusId) === Number(statusId));
    }
    return of(result).pipe(delay(300));
  }

  getById(id: number): Observable<TaskItem> {
    const task = this.tasks.find(t => t.id === id)!;
    return of(task).pipe(delay(300));
  }

  add(data: TaskCreateRequest): Observable<TaskItem> {
    const newTask: TaskItem = { id: this.nextId++, ...data };
    this.tasks.push(newTask);
    return of(newTask).pipe(delay(300));
  }

  update(data: TaskUpdateRequest): Observable<TaskItem> {
    const index = this.tasks.findIndex(t => t.id === data.id);
    if (index !== -1) this.tasks[index] = { ...this.tasks[index], ...data };
    return of(this.tasks[index]).pipe(delay(300));
  }

  delete(id: number): Observable<void> {
    this.tasks = this.tasks.filter(t => t.id !== id);
    return of(undefined).pipe(delay(300));
  }
}
