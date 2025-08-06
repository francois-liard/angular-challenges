import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Todo } from './todo/interface.todo';
import { TodoService } from './todo/service.todo';

@Component({
  imports: [CommonModule, MatProgressSpinnerModule],
  selector: 'app-root',
  template: `
    <div class="flex flex-col gap-2 p-4">
      <h1 class="text-2xl font-bold">Todo List</h1>

      <!-- Loading spinner -->
      @if (isLoading) {
        <div class="flex items-center justify-center p-8">
          <mat-spinner diameter="40"></mat-spinner>
        </div>
      } @else {
        <div class="flex flex-col gap-2">
          @for (todo of todos; track todo.id) {
            <div [className]="todo.completed ? 'completed' : ''">
              <span>{{ todo.title }}</span>
              <button (click)="update(todo)">Update</button>
              <input
                type="checkbox"
                [checked]="todo.completed"
                (change)="update(todo)" />
              <button (click)="delete(todo)">Delete</button>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      .completed {
        text-decoration: line-through;
      }
    `,
  ],
})
export class AppComponent implements OnInit {
  private todoService = inject(TodoService);

  todos!: Todo[];
  isLoading = true;

  ngOnInit(): void {
    this.todoService.getTodos().subscribe({
      next: (todos) => {
        this.todos = todos;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading todos:', error);
        this.isLoading = false;
      },
    });
  }

  update(todo: Todo) {
    this.todoService.updateTodo(todo).subscribe((todoUpdated) => {
      this.todos = this.todos.map((t) =>
        t.id === todoUpdated.id ? todoUpdated : t,
      );
    });
  }

  delete(todo: Todo) {
    this.todoService.deleteTodo(todo).subscribe(() => {
      this.todos = this.todos.filter((t) => t.id !== todo.id);
    });
  }
}
