import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritoService {
<<<<<<< HEAD

=======
  // Usamos BehaviorSubject para emitir cambios en los favoritos
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
  private favoritoSubject = new BehaviorSubject<any[]>([]);

  constructor() {}

<<<<<<< HEAD
  // Observable para escuchar cambios
=======
  // Método para obtener los favoritos como observable
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
  get favorito$(): Observable<any[]> {
    return this.favoritoSubject.asObservable();
  }

<<<<<<< HEAD
  // Obtener favoritos actuales
  obtenerFavoritos(): any[] {
    return this.favoritoSubject.getValue();
  }

  // Agregar un producto a favoritos
  agregarFavorito(producto: any): void {
    const favoritos = this.obtenerFavoritos();
    const existe = favoritos.find(p => p.id === producto.id);
    if (!existe) {
      this.favoritoSubject.next([...favoritos, producto]);
=======
  // Agregar un producto a favoritos
  agregarProducto(producto: any): void {
    const favoritoActual = this.favoritoSubject.getValue();

    const productoExistente = favoritoActual.find(p => p.nombre === producto.nombre);

    if (!productoExistente) {
      const nuevoFavorito = [...favoritoActual, producto];
      this.favoritoSubject.next(nuevoFavorito);
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
    } else {
      console.log('El producto ya está en favoritos');
    }
  }

<<<<<<< HEAD
  // Eliminar un producto
  eliminarFavorito(id: number): void {
    const favoritos = this.obtenerFavoritos().filter(p => p.id !== id);
    this.favoritoSubject.next(favoritos);
  }

  // Vaciar todo
  vaciarFavoritos(): void {
=======
  // Obtener los productos actuales
  obtenerFavorito(): any[] {
    return this.favoritoSubject.getValue();
  }

  // Vaciar los favoritos
  vaciarFavorito(): void {
>>>>>>> 20e5964c6a63af4072561e96bb7b3eaf38bf8b6a
    this.favoritoSubject.next([]);
  }
}
