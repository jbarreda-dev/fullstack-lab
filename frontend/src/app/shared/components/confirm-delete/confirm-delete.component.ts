import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-delete',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="display:flex; gap:10px; align-items:center;">
      <button class="btn btn-danger" type="button" (click)="ask()" [disabled]="disabled">
        {{ buttonText }}
      </button>

      <span *ngIf="confirming" class="muted">
        {{ confirmText }}
        <button class="btn" type="button" (click)="cancel()" [disabled]="disabled">Cancelar</button>
        <button class="btn btn-danger" type="button" (click)="confirm()" [disabled]="disabled">Sí, eliminar</button>
      </span>
    </div>
  `,
})
export class ConfirmDeleteComponent {
  @Input() buttonText = 'Eliminar';
  @Input() confirmText = '¿Seguro?';
  @Input() disabled = false;

  @Output() confirmed = new EventEmitter<void>();

  confirming = false;

  ask(): void {
    this.confirming = true;
  }

  cancel(): void {
    this.confirming = false;
  }

  confirm(): void {
    this.confirming = false;
    this.confirmed.emit();
  }
}
