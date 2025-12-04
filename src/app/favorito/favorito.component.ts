import { Component, OnInit } from '@angular/core';
import { FavoritoService } from '../servicios/favorito.service';
import { Router } from '@angular/router';  
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // necesario para ngModel

@Component({
  selector: 'app-favorito',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './favorito.component.html',
  styleUrls: ['./favorito.component.css']
})
export class FavoritoComponent implements OnInit {
  favorito: any[] = [];

  constructor(
    private favoritoService: FavoritoService,
    private router: Router
  ) {}

  ngOnInit() {
    // Suscripción para mantener sincronizado
    this.favoritoService.favorito$.subscribe(favorito => {
      // Agregamos cantidad por defecto si no existe
      this.favorito = favorito.map(item => ({
        ...item,
        cantidad: item.cantidad || 1
      }));
    });
  }

  eliminarProducto(id: number) {
    this.favoritoService.eliminarFavorito(id);
  }

  vaciarFavorito() {
    this.favoritoService.vaciarFavoritos();
  }

  irAInicio() {
    this.router.navigate(['/inicio']);
  }

  comprarProducto(producto: any) {
    alert(`Has comprado: ${producto.nombre} por ${producto.precio} ARS.`);
    // Aquí podrías implementar lógica real de compra
  }
}
