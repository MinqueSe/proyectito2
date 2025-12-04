import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritoService {

  private favoritoSubject = new BehaviorSubject<any[]>([]);

  constructor() {}

  // Observable para escuchar cambios
  get favorito$(): Observable<any[]> {
    return this.favoritoSubject.asObservable();
  }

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
    } else {
      console.log('El producto ya está en favoritos');
    }
  }

  // Eliminar un producto
  eliminarFavorito(id: number): void {
    const favoritos = this.obtenerFavoritos().filter(p => p.id !== id);
    this.favoritoSubject.next(favoritos);
  }

  // Vaciar todo
  vaciarFavoritos(): void {
    this.favoritoSubject.next([]);
  }
}
