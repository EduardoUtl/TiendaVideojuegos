import { Component, OnInit } from '@angular/core';
import { ProductosService } from '../servicios/productos';
import { Producto } from '../models/producto';
import { CommonModule } from '@angular/common';
import { BuscadorComponent } from '../buscador/buscador';

@Component({
  selector: 'app-listado-productos',
  standalone: true,
  imports: [CommonModule, BuscadorComponent],
  templateUrl: './listado-productos.html',
  styleUrls: ['./listado-productos.css']
})
export class ListadoProductosComponent implements OnInit {
  productos: Producto[] = [];

  constructor(private productosService: ProductosService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.productosService.getProductos().subscribe(data => {
      this.productos = data;
      this.productosFiltrados = data;
    });
  }

  productosFiltrados: Producto[] = [];

aplicarFiltro(filtro: { nombre: string, categoria: number | null }): void {
  this.productosFiltrados = this.productos.filter(p =>
    (filtro.nombre === '' || p.nombre.toLowerCase().includes(filtro.nombre.toLowerCase())) &&
    (filtro.categoria === null || p.idCategoria === filtro.categoria)
  );
}

}
