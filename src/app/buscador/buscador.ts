import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { Categoria } from '../models/categoria';
import { ProductosService } from '../servicios/productos';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscador.html',
  styleUrls: ['./buscador.css']
})
export class BuscadorComponent {
  filtroNombre: string = '';
  filtroCategoria: number | null = null;
  categorias: Categoria[] = [];

  @Output() filtroChange = new EventEmitter<{ nombre: string, categoria: number | null }>();

  constructor(private productosService: ProductosService) {
    this.productosService.getCategorias().subscribe(data => {
      this.categorias = data;
    });
  }

  aplicarFiltro(): void {
    this.filtroChange.emit({ nombre: this.filtroNombre, categoria: this.filtroCategoria });
  }
}
