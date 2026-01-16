import { Injectable, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ErrorService {

  lastMessage = signal<string | null>(null);

  handle(error: any): void {
    const msg = this.toUserMessage(error);
    this.lastMessage.set(msg);

    console.error('[Global API Error]', error);
    console.warn('[User-friendly]', msg);
  }

  clear(): void {
    this.lastMessage.set(null);
  }

  private toUserMessage(error: any): string {

    if (error instanceof HttpErrorResponse) {

      if (error.status === 0) {
        return 'No se pudo conectar con el servidor. Verifica que el backend esté encendido.';
      }


      const backendMessage = error.error?.message;


      if (error.status === 400) {
        if (Array.isArray(backendMessage)) {
          return 'Datos inválidos: ' + backendMessage.join(', ');
        }
        return typeof backendMessage === 'string'
          ? `Datos inválidos: ${backendMessage}`
          : 'Datos inválidos. Revisa los campos e inténtalo de nuevo.';
      }

      if (error.status === 404) return 'No se encontró el recurso solicitado.';
      if (error.status === 401) return 'No autorizado. Inicia sesión nuevamente.';
      if (error.status === 403) return 'No tienes permisos para realizar esta acción.';
      if (error.status >= 500) return 'Error interno del servidor. Intenta más tarde.';


      return 'Ocurrió un error inesperado al comunicar con el servidor.';
    }

    // Errores no HTTP
    if (error?.message) return error.message;
    return 'Ocurrió un error inesperado.';
  }
}
