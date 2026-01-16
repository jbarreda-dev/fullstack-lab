import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';

@Component({
  selector: 'app-post-create',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './post-create.component.html',
})
export class PostCreateComponent {
  title = '';
  body = '';
  author = '';
  error: any = null;
  saving = false;

  bulkJson = `[
    { "title": "Bulk 1", "body": "Contenido 1", "author": "User 1" },
    { "title": "Bulk 2", "body": "Contenido 2", "author": "User 2" }
  ]`;

  bulkResult: any = null;
  bulkError: any = null;
  bulkLoading = false;

  bulkPreviewCount = 0;
  bulkPreviewSample: { title: string; author: string }[] = [];
  bulkValidationErrors: string[] = [];

submitBulk(): void {
  this.bulkResult = null;
  this.bulkError = null;
  this.bulkPreviewCount = 0;
  this.bulkPreviewSample = [];
  this.bulkValidationErrors = [];

  let parsed: any;
  try {
    parsed = JSON.parse(this.bulkJson);
  } catch {
    this.bulkError = { message: 'JSON inválido. Debe ser un array de posts.' };
    return;
  }

  if (!Array.isArray(parsed)) {
    this.bulkError = { message: 'El JSON debe ser un array: [ {..}, {..} ]' };
    return;
  }

  // Preview
  this.setBulkPreview(parsed);

  const ok = this.validateBulkPosts(parsed);
  if (!ok) return;

  this.bulkLoading = true;
  this.api.bulkPosts(parsed).subscribe({
    next: (res) => {
      this.bulkResult = res;
      this.bulkLoading = false;
    },
    error: (err) => {
      this.bulkError = err;
      this.bulkLoading = false;
    },
  });
}


selectedFileName = '';

onBulkFileSelected(event: Event): void {
  this.bulkResult = null;
  this.bulkError = null;
  this.bulkPreviewCount = 0;
  this.bulkPreviewSample = [];
  this.bulkValidationErrors = [];

  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;

  this.selectedFileName = file.name;

  if (!file.name.toLowerCase().endsWith('.json')) {
    this.bulkError = { message: 'El archivo debe ser .json' };
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const text = String(reader.result ?? '');
      const parsed = JSON.parse(text);

      if (!Array.isArray(parsed)) {
        this.bulkError = { message: 'El JSON debe ser un array: [ {..}, {..} ]' };
        return;
      }

      // Preview
      this.setBulkPreview(parsed);

      // Validación rápida en frontend
      const ok = this.validateBulkPosts(parsed);
      if (!ok) {
        // se muestra el JSON para aplicar correcciones
        this.bulkJson = JSON.stringify(parsed, null, 2);
        return;
      }

      // Si todo ok, se visualiza en el textarea
      this.bulkJson = JSON.stringify(parsed, null, 2);
    } catch {
      this.bulkError = { message: 'No se pudo leer el JSON. Verifica el formato.' };
    }
  };

  reader.readAsText(file);
}




private validateBulkPosts(data: any[]): boolean {
  this.bulkValidationErrors = [];

  data.forEach((item, i) => {
    const idx = i + 1;
    if (!item || typeof item !== 'object') {
      this.bulkValidationErrors.push(`#${idx}: Item no es un objeto`);
      return;
    }

    if (typeof item.title !== 'string' || item.title.trim().length === 0) {
      this.bulkValidationErrors.push(`#${idx}: title es requerido`);
    }
    if (typeof item.body !== 'string' || item.body.trim().length === 0) {
      this.bulkValidationErrors.push(`#${idx}: body es requerido`);
    }
    if (typeof item.author !== 'string' || item.author.trim().length === 0) {
      this.bulkValidationErrors.push(`#${idx}: author es requerido`);
    }
  });

  return this.bulkValidationErrors.length === 0;
}

private setBulkPreview(data: any[]): void {
  this.bulkPreviewCount = data.length;
  this.bulkPreviewSample = data.slice(0, 3).map((x) => ({
    title: String(x.title ?? ''),
    author: String(x.author ?? ''),
  }));
}


  constructor(private api: ApiService, private router: Router) {}

  save(): void {
    this.error = null;
    this.saving = true;
    this.api.createPost({ title: this.title, body: this.body, author: this.author }).subscribe({
      next: (created) => {
        this.saving = false;
        this.router.navigate(['/posts', created._id]);
      },
      error: (err) => {
        this.error = err;
        this.saving = false;
      },
    });
  }
}
