import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
<<<<<<< HEAD
import { Router } from '@angular/router';
import { CarritoService } from '../../servicios/carrito.service';
=======
import { FormsModule } from '@angular/forms';
import { CarritoService } from '../../servicios/carrito.service';
import { Producto } from '../../modelos/producto.model';

import { Router } from '@angular/router';
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a

@Component({
  selector: 'app-carrito',
  standalone: true,
<<<<<<< HEAD
  imports: [CommonModule],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent implements OnInit {

  // Arreglo donde se almacenan los productos del carrito recibidos desde el backend.
  carrito: any[] = [];

  // Costo fijo de envío (puede parametrizarse más adelante).
  envio: number = 1500;

  // Total acumulado del carrito (se recalcula cada vez que cambian los items).
  total: number = 0;

  constructor(
    // Servicio que maneja todas las peticiones relacionadas al carrito.
    public carritoService: CarritoService,

    // Router para navegar a la pantalla de compra.
    private router: Router
  ) {}

  // Método del ciclo de vida de Angular, se ejecuta al inicializar el componente.
  ngOnInit(): void {
    this.cargarCarrito(); // Carga los productos del carrito desde el backend.
  }

  // Solicita los ítems del carrito al backend y los actualiza en el componente.
  cargarCarrito(): void {
    this.carritoService.obtenerCarrito().subscribe({
      next: (items: any[]) => {
        // En caso de respuesta válida, guardamos los ítems o un array vacío.
        this.carrito = items || [];

        // Recalculamos el total del carrito.
        this.calcularTotal();
      },
      error: () => {
        // Si hubo un error, mostramos carrito vacío y total 0.
        this.carrito = [];
        this.total = 0;
      }
    });
  }

  // Calcula el total sumando los subtotales de todos los productos.
  calcularTotal(): void {
    this.total = this.carrito.reduce(
      (sum, item) => sum + Number(item.subtotal),
      0
    );
  }

  // Cambia la cantidad de un ítem del carrito.
  // Ahora trabaja correctamente con id_detalle_carrito proveniente del backend.
  cambiarCantidad(idDetalleCarrito: number, event: any): void {
    const nuevaCantidad = Number(event.target.value);

    this.carritoService.actualizarCantidad(idDetalleCarrito, nuevaCantidad).subscribe({
      next: (res: any) => {
        // El backend puede devolver el carrito dentro de res.carrito.
        // Por compatibilidad, también aceptamos res directo.
        const items = res.carrito ?? res ?? [];

        this.carrito = items;
        this.calcularTotal();
      }
    });
  }

  // Elimina un ítem del carrito usando su id_detalle_carrito.
  eliminar(idDetalleCarrito: number): void {
    this.carritoService.eliminarProducto(idDetalleCarrito).subscribe({
      next: (res: any) => {
        // Igual manejo de compatibilidad con res o res.carrito.
        const items = res.carrito ?? res ?? [];

        this.carrito = items;
        this.calcularTotal();
      }
    });
  }

  // Vacía completamente el carrito.
  vaciarCarrito(): void {
    this.carritoService.vaciarCarrito().subscribe({
      next: () => {
        // Resetea carrito y total al vaciarse.
        this.carrito = [];
        this.total = 0;
      }
    });
  }

  // Navega a la página de compra para finalizar el proceso.
  irACompra(): void {
    this.router.navigate(['/compra']);
  }
}
=======
  imports: [CommonModule, FormsModule],
  templateUrl: './carrito.component.html',
})
export class CarritoComponent implements OnInit {
  // Arreglo que guarda los productos en el carrito, con su cantidad
  productosEnCarrito: { producto: Producto; cantidad: number }[] = [];

  // Inyectamos el servicio del carrito en el constructor
  constructor(private carritoService: CarritoService, private router: Router) { }

  // Método que se ejecuta cuando el componente se inicializa
  ngOnInit(): void {
    // Nos suscribimos al observable del carrito para mantener actualizada la lista de productos
    this.carritoService.carrito$.subscribe((productos) => {
      this.productosEnCarrito = productos;
    });
  }

  // Método para aumentar la cantidad de un producto en el carrito
  agregarCantidad(index: number) {
    // Se obtiene el item (producto con cantidad) del carrito según el índice recibido
    const item = this.productosEnCarrito[index];

    // Llama al servicio del carrito para actualizar la cantidad del producto,
    // sumando 1 a la cantidad actual
    this.carritoService.actualizarCantidad(item.producto.id, item.cantidad + 1);
  }

  // Método para disminuir la cantidad de un producto en el carrito
  quitarCantidad(index: number) {
    // Se obtiene el item (producto con cantidad) del carrito según el índice recibido
    const item = this.productosEnCarrito[index];

    // Se verifica que la cantidad actual sea mayor a 1 para evitar cantidades menores o iguales a 0
    if (item.cantidad > 1) {
      // Se llama al servicio del carrito para actualizar la cantidad del producto,
      // restando 1 a la cantidad actual
      this.carritoService.actualizarCantidad(item.producto.id, item.cantidad - 1);
    }
  }

  // Método para eliminar completamente un producto del carrito
  eliminarProducto(productoId: number) {
    this.carritoService.eliminarDelCarrito(productoId);
  }

  // Método para vaciar todo el carrito
  vaciarCarrito() {                            
    this.carritoService.vaciarCarrito();
  }
  
  // Navega al formulario de compra
irAFormularioCompra() {
  // Redirige al usuario a la ruta '/compra', donde se encuentra el formulario para finalizar la compra
  this.router.navigate(['/compra']);
}

// Calcula el total del carrito de compras
calcularTotal(): number {
  // Recorre el arreglo de productos en el carrito y suma el resultado de (precio * cantidad) de cada ítem
  return this.productosEnCarrito.reduce((total, item) => {
    return total + item.producto.precio * item.cantidad;
  }, 0); // El acumulador 'total' comienza en 0
}
}
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
