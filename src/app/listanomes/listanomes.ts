import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listanomes',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './listanomes.html',
  styleUrl: './listanomes.css',
})
export class Listanomes {
  // nome que sera figitado pelo input
  novoNome: string = '';

  // lista nomes
  Listanomes: string[] = [];

  // funcao p adicionar nomes na lista
  adicionarNomes() {
    // vertificar se novoNome nao esta vazio
    if (this.novoNome.trim()) {
      // adiciona nome na lista
      this.Listanomes.push(this.novoNome);
      this.novoNome = '';
    }
  }
  // remover um nome da lista

  removerNome(index: number) {
    this.Listanomes.splice(index, 1);
  }
}
