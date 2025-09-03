import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ex1',
  imports: [CommonModule, FormsModule],
  templateUrl: './ex1.html',
  styleUrl: './ex1.css',
})
export class Ex1 {
  numero: number | null = null;
  numeros: number[] = [];

  adicionarNumero(): void {
    if (this.numero !== null) {
      this.numeros.push(this.numero);
      this.numero = null;
    }
  }

  removerNumero(index: number): void {
    this.numeros.splice(index, 1);
  }

  get soma(): number {
    return this.numeros.reduce((acc, val) => acc + val, 0);
  }

  get media(): number {
    return this.numeros.length ? this.soma / this.numeros.length : 0;
  }
}
