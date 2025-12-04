import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../servicios/product.service';
import { CarritoService } from '../servicios/carrito.service';
import { FavoritoService } from '../servicios/favorito.service';
import { Producto } from '../modelos/producto.model';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {

  productos: Producto[] = [];
  cargando = true;
  error: string | null = null;

  constructor(
    private productService: ProductService,
    private carritoService: CarritoService,
    private favoritoService: FavoritoService
  ) { }

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.productos = data.map(prod => {
          const imagenURL = prod.imagen
            ? `http://localhost/api_proyecto/public/uploads/${prod.imagen}`
            : 'assets/no-image.png';

          return {
            ...prod,
            disponibilidad: prod.stock > 0,
            cantidad: 1,
            imagenes: [imagenURL],
            currentIndex: 0,
            imagen: imagenURL // <-- clave para el carrito
          };
        });
        this.cargando = false;
      },
      error: (err) => {
        this.error = err.message;
        this.cargando = false;
      }
    });
  }

  // ================================
  // 🖼️ MÉTODOS PARA EL CARRUSEL
  // ================================
  imagenAnterior(producto: Producto): void {
    if (!producto.imagenes || producto.imagenes.length <= 1) return;
    producto.currentIndex = producto.currentIndex! > 0
      ? producto.currentIndex! - 1
      : producto.imagenes.length - 1;
  }

  imagenSiguiente(producto: Producto): void {
    if (!producto.imagenes || producto.imagenes.length <= 1) return;
    producto.currentIndex = (producto.currentIndex! + 1) % producto.imagenes.length;
  }

  getImagenActual(producto: Producto): string {
    if (!producto.imagenes || producto.imagenes.length === 0) return 'assets/no-image.png';
    return producto.imagenes[producto.currentIndex || 0] || 'assets/no-image.png';
  }

  // ================================
  // 🛒 AGREGAR AL CARRITO
  // ================================

  agregar(producto: Producto) {
    const prodParaCarrito: Producto = {
      id: producto.id,
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock,
      imagen: this.getImagenActual(producto) // 🔹 imagen correcta
    };

    // ⚠ Usar el método correcto del servicio
    this.carritoService.agregarAlCarrito(prodParaCarrito);
  }


  // ⭐ AGREGAR A FAVORITOS
  agregarAFavoritos(producto: Producto) {
    const prodParaFavorito: Producto = {
      id: producto.id,
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      stock: producto.stock,
      imagen: this.getImagenActual(producto)
    };
    this.favoritoService.agregarFavorito(prodParaFavorito);
  }

  // ================================
  // 💵 COMPRAR
  // ================================
  comprar(producto: Producto) {
    alert(`Comprar → ${producto.nombre} por ${producto.precio} ARS.`);
  }
}
