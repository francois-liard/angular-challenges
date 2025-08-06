import { Component, inject, OnInit } from '@angular/core';
import { Todo } from './todo/interface.todo';
import { TodoService } from './todo/service.todo';

@Component({
  imports: [],
  selector: 'app-root',
  template: `
    @for (todo of todos; track todo.id) {
      {{ todo.title }}
      <button (click)="update(todo)">Update</button>
    }
  `,
  styles: [],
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
}
