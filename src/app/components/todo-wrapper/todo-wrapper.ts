import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoForm } from '../todo-form/todo-form';
import { TodoList } from '../todo-list/todo-list';

interface Todo {
  text: string;
  completed: boolean;
}

@Component({
  selector: 'app-todo-wrapper',
  standalone: true,
  imports: [CommonModule, TodoForm, TodoList],
  templateUrl: './todo-wrapper.html',
  styleUrls: ['./todo-wrapper.css']
})
export class TodoWrapper {
  todos: Todo[] = [];

  addTodo(newTask: string) {
    if (newTask.trim()) {
      this.todos.push({ text: newTask, completed: false });
    }
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
  }

  toggleComplete(index: number) {
    this.todos[index].completed = !this.todos[index].completed;
  }
}
