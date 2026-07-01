import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio';
import { ListadoProductosComponent } from './listado-productos/listado-productos';


export const routes: Routes = [
  { path: '', component: InicioComponent },
  { path: 'productos', component: ListadoProductosComponent },
];
