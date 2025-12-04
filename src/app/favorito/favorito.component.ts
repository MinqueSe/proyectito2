import { Component, OnInit } from '@angular/core';
import { FavoritoService } from '../servicios/favorito.service';
import { Router } from '@angular/router';  
import { CommonModule } from '@angular/common';
<<<<<<< HEAD
import { FormsModule } from '@angular/forms'; // necesario para ngModel
=======
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a

@Component({
  selector: 'app-favorito',
  standalone: true,
<<<<<<< HEAD
  imports: [CommonModule, FormsModule],
=======
  imports: [CommonModule],
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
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
<<<<<<< HEAD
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
=======
    this.favoritoService.favorito$.subscribe(favorito => {
      this.favorito = favorito;
    });
  }

  vaciarFavorito() {
    this.favoritoService.vaciarFavorito();
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
  }

  irAInicio() {
    this.router.navigate(['/inicio']);
  }

  comprarProducto(producto: any) {
<<<<<<< HEAD
    alert(`Has comprado: ${producto.nombre} por ${producto.precio} ARS.`);
=======
    alert(`Has comprado: ${producto.nombre} por ${producto.precio} soles.`);
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
    // Aquí podrías implementar lógica real de compra
  }
}
