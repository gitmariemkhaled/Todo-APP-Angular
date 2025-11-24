import { Component } from '@angular/core';
import { TodoWrapper } from './components/todo-wrapper/todo-wrapper';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TodoWrapper],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
