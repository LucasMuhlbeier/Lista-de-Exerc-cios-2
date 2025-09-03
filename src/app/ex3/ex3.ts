import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ex3',
  imports: [FormsModule, CommonModule],
  templateUrl: './ex3.html',
  styleUrl: './ex3.css',
})
export class Ex3 {
  nome: string = '';
  listaNomes: string[] = [];

  adicionarNome() {
    if (this.nome.trim() !== '') {
      this.listaNomes.push(this.nome.trim());
      this.nome = '';
    }
  }

  removerNome(index: number) {
    this.listaNomes.splice(index, 1);
  }
}
