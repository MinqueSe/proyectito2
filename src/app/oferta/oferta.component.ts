import { Component, OnInit, OnDestroy } from '@angular/core';
import { CarritoService } from '../servicios/carrito.service';
import { FavoritoService } from '../servicios/favorito.service';
import { Producto } from '../modelos/producto.model';
import { CommonModule } from '@angular/common';

interface Auto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagenes: string[];
  currentIndex: number;
}

@Component({
  selector: 'app-oferta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './oferta.component.html',
  styleUrls: ['./oferta.component.css']
})
export class OfertaComponent implements OnInit, OnDestroy {

  autosEnOferta: Auto[] = [
    { 
      id: 1, 
      nombre: 'Oferta Golf', 
      descripcion: 'Hatchback compacto con gran rendimiento.', 
      precio: 4000000, 
      imagenes: ['https://images.dealer.com/ddc/vehicles/2024/Volkswagen/Golf%20R/Hatchback/perspective/front-left/2024_24.png'], 
      currentIndex: 0 
    },
    { 
      id: 2, 
      nombre: 'Oferta Taos', 
      descripcion: 'SUV compacto con excelente eficiencia.', 
      precio: 5500000, 
      imagenes: ['https://tse4.mm.bing.net/th/id/OIP.IhJ_qEBs1lywq5Tfq4mvAQHaEc?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3'], 
      currentIndex: 0 
    }
  ];

  intervalId: any;

  constructor(private carritoService: CarritoService, private favoritoService: FavoritoService) {}

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.autosEnOferta.forEach(auto => {
        auto.currentIndex = (auto.currentIndex + 1) % auto.imagenes.length;
      });
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  agregarAlCarrito(auto: Auto): void {
    const producto: Producto = {
      id: auto.id,
      nombre: auto.nombre,
      descripcion: auto.descripcion,
      precio: auto.precio,
      imagen: auto.imagenes[auto.currentIndex],
      stock: 10 // Asignamos un stock de ejemplo
    };

    // Llamamos al servicio para agregar el producto al carrito
    this.carritoService.agregarAlCarrito(producto).subscribe({
      next: (res) => {
        console.log('Producto agregado al carrito', res);
      },
      error: (err) => {
        console.error('Error al agregar al carrito', err);
      }
    });
  }

  // Modificado: Esta función ahora recibe el evento para poder manejar el cambio del checkbox
  agregarAFavoritos(auto: Auto, event: any): void {
    const producto: Producto = {
      id: auto.id,
      nombre: auto.nombre,
      descripcion: auto.descripcion,
      precio: auto.precio,
      imagen: auto.imagenes[auto.currentIndex],
      stock: 10 // Asignamos un stock de ejemplo
    };

    // Si el checkbox está marcado, agregamos a favoritos
    if (event.target.checked) {
      this.favoritoService.agregarFavorito(producto);
      console.log('Producto agregado a favoritos:', producto);
    } else {
      // Si el checkbox no está marcado, eliminamos de favoritos
      this.favoritoService.eliminarFavorito(producto.id);
      console.log('Producto eliminado de favoritos:', producto);
    }
  }

  imagenAnterior(auto: Auto) {
    auto.currentIndex = auto.currentIndex > 0 ? auto.currentIndex - 1 : auto.imagenes.length - 1;
  }

  imagenSiguiente(auto: Auto) {
    auto.currentIndex = (auto.currentIndex + 1) % auto.imagenes.length;
  }
}
