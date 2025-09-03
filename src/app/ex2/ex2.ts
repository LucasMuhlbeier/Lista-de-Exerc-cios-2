import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ex2',
  imports: [FormsModule, CommonModule],
  templateUrl: './ex2.html',
  styleUrl: './ex2.css',
})
export class Ex2 {
  nomeProduto: string = '';
  precoProduto: number | null = null;

  listaCompras: { nome: string; preco: number }[] = [];

  adicionarProduto(): void {
    if (
      this.nomeProduto.trim() &&
      this.precoProduto !== null &&
      this.precoProduto >= 0
    ) {
      this.listaCompras.push({
        nome: this.nomeProduto.trim(),
        preco: this.precoProduto,
      });

      // Limpa os campos
      this.nomeProduto = '';
      this.precoProduto = null;
    }
  }

  removerProduto(index: number): void {
    this.listaCompras.splice(index, 1);
  }

  get total(): number {
    return this.listaCompras.reduce((soma, item) => soma + item.preco, 0);
  }
}
