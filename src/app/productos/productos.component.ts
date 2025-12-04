import { Component, OnInit } from '@angular/core';
<<<<<<< HEAD
import { CommonModule } from '@angular/common';
=======
import { CommonModule, CurrencyPipe } from '@angular/common';
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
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
<<<<<<< HEAD
  ) { }
=======
  ) {}
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.productos = data.map(prod => {
<<<<<<< HEAD
=======
          // Generar URL completa de la imagen
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
          const imagenURL = prod.imagen
            ? `http://localhost/api_proyecto/public/uploads/${prod.imagen}`
            : 'assets/no-image.png';

          return {
            ...prod,
            disponibilidad: prod.stock > 0,
            cantidad: 1,
<<<<<<< HEAD
            imagenes: [imagenURL],
            currentIndex: 0,
            imagen: imagenURL // <-- clave para el carrito
          };
        });
        this.cargando = false;
      },
=======
            imagenes: [imagenURL],  // Carrusel compatible
            currentIndex: 0
          };
        });

        this.cargando = false;
      },

>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
      error: (err) => {
        this.error = err.message;
        this.cargando = false;
      }
    });
  }

  // ================================
  // 🖼️ MÉTODOS PARA EL CARRUSEL
  // ================================
<<<<<<< HEAD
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
=======
  
  // Navegar a imagen anterior
  imagenAnterior(producto: Producto): void {
    if (!producto.imagenes || producto.imagenes.length <= 1) return;
    
    // Asegurar que currentIndex existe
    if (producto.currentIndex === undefined) {
      producto.currentIndex = 0;
    }
    
    producto.currentIndex = producto.currentIndex > 0 
      ? producto.currentIndex - 1 
      : producto.imagenes.length - 1;
  }

  // Navegar a imagen siguiente
  imagenSiguiente(producto: Producto): void {
    if (!producto.imagenes || producto.imagenes.length <= 1) return;
    
    // Asegurar que currentIndex existe
    if (producto.currentIndex === undefined) {
      producto.currentIndex = 0;
    }
    
    producto.currentIndex = (producto.currentIndex + 1) % producto.imagenes.length;
  }

  // Obtener URL de imagen actual
  getImagenActual(producto: Producto): string {
    if (!producto.imagenes || producto.imagenes.length === 0) {
      return 'assets/no-image.png';
    }
    
    const index = producto.currentIndex || 0;
    return producto.imagenes[index] || 'assets/no-image.png';
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
  }

  // ================================
  // 🛒 AGREGAR AL CARRITO
  // ================================
<<<<<<< HEAD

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
=======
  agregar(producto: Producto) {
    this.carritoService.agregarProducto(producto);
  }

  // ================================
  // ⭐ AGREGAR A FAVORITOS
  // ================================
  agregarAFavoritos(producto: Producto) {
    this.favoritoService.agregarProducto(producto);
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
  }

  // ================================
  // 💵 COMPRAR
  // ================================
  comprar(producto: Producto) {
<<<<<<< HEAD
    alert(`Comprar → ${producto.nombre} por ${producto.precio} ARS.`);
  }
}
=======
    console.log("Comprar →", producto);
    // Aquí puedes redirigir a /compra
  }
}
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
