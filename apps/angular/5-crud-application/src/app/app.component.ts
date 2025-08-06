import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Todo } from './todo/interface.todo';
import { TodoService } from './todo/service.todo';

@Component({
  imports: [CommonModule],
  selector: 'app-root',
  template: `
    <div class="flex flex-col gap-2 p-4">
      <h1 class="text-2xl font-bold">Todo List</h1>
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

  ngOnInit(): void {
    this.todoService.getTodos().subscribe((todos) => {
      this.todos = todos;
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
