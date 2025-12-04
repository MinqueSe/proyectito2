import { Component, OnInit, OnDestroy } from '@angular/core';
import { CarritoService } from '../servicios/carrito.service';
<<<<<<< HEAD
import { FavoritoService } from '../servicios/favorito.service';
import { Producto } from '../modelos/producto.model';
import { CommonModule } from '@angular/common';

interface Auto {
  id: number;
=======
import { CommonModule } from '@angular/common';
import { Producto } from '../modelos/producto.model'; // Asegúrate de tener esta ruta correcta

interface Auto {
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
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
<<<<<<< HEAD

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
=======
  autosEnOferta: Auto[] = [
    { nombre: 'Oferta Golf', descripcion: 'Hatchback compacto con gran rendimiento y tecnología avanzada.', precio: 4000000, imagenes: [
        'https://images.dealer.com/ddc/vehicles/2024/Volkswagen/Golf%20R/Hatchback/perspective/front-left/2024_24.png',
        'https://images.jazelc.com/uploads/galpinvolkswagen/2023-Volkswagen-Golf-GTI.png'
      ], currentIndex: 0 
    },
    { nombre: 'Oferta Taos', descripcion: 'SUV compacto con excelente eficiencia y tecnología moderna.', precio: 5500000, imagenes: [
        'https://tse4.mm.bing.net/th/id/OIP.IhJ_qEBs1lywq5Tfq4mvAQHaEc?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        'https://th.bing.com/th/id/R.cf05ee86a0cee7c5eae7320296783a9f?rik=hUc1ryUTmN8yOA&pid=ImgRaw&r=0'
      ], currentIndex: 0
    },
    { nombre: 'Oferta Passat', descripcion: 'Sedán elegante y espacioso ideal para viajes largos y confort diario.', precio: 5900000, imagenes: [
        'https://tse1.mm.bing.net/th/id/OIP.kQD_MI3p0ndK_N9fhb_ctwHaEF?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3',
        'https://www.pngmart.com/files/22/Volkswagen-Passat-2019-Download-PNG-Image.png'
      ], currentIndex: 0
    },
    { nombre: 'Oferta Jetta', descripcion: 'Sedán compacto con diseño moderno, eficiente y confiable.', precio: 4500000, imagenes: [
        'https://images.dealer.com/ddc/vehicles/2024/Volkswagen/Jetta/Sedan/perspective/front-left/2024_24.png',
        'https://tse2.mm.bing.net/th/id/OIP.V7RHFxYnKp17Ze0IFdkHugHaFj?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3'
      ], currentIndex: 0
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
    }
  ];

  intervalId: any;

<<<<<<< HEAD
  constructor(private carritoService: CarritoService, private favoritoService: FavoritoService) {}
=======
  constructor(private carritoService: CarritoService) {}
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a

  ngOnInit(): void {
    this.intervalId = setInterval(() => {
      this.autosEnOferta.forEach(auto => {
        auto.currentIndex = (auto.currentIndex + 1) % auto.imagenes.length;
      });
    }, 5000);
  }

  ngOnDestroy(): void {
<<<<<<< HEAD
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
=======
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  // Método corregido para convertir Auto en Producto antes de agregarlo al carrito
  agregarAlCarrito(auto: Auto): void {
    const producto: Producto = {
      id: Math.floor(Math.random() * 100000), // ID temporal único
      nombre: auto.nombre,
      descripcion: auto.descripcion,
      precio: auto.precio,
      imagen: auto.imagenes[auto.currentIndex], // toma la imagen actual
      stock: 10 // stock fijo por defecto
    };

    this.carritoService.agregarAlCarrito(producto);
    alert(`${producto.nombre} agregado al carrito`);
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
  }
}
