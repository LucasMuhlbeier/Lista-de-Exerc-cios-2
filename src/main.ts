import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { Listanomes } from './app/listanomes/listanomes';
import { Ex1 } from './app/ex1/ex1';
import { Ex2 } from './app/ex2/ex2';
import { Ex3 } from './app/ex3/ex3';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Listanomes, Ex1, Ex2, Ex3],
  template: `
  <app-listanomes></app-listanomes> <app-ex1></app-ex1>
  <app-ex2></app-ex2>   <app-ex3></app-ex3>
`,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
