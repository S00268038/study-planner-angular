import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StudyModule, ModuleInput } from '../models/module.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ModuleService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/modules`;

  getModules(): Observable<StudyModule[]> {
    return this.http.get<StudyModule[]>(this.apiUrl);
  }

  getModule(id: string): Observable<StudyModule> {
    return this.http.get<StudyModule>(`${this.apiUrl}/${id}`);
  }

  addModule(module: ModuleInput): Observable<StudyModule> {
    return this.http.post<StudyModule>(this.apiUrl, module);
  }

    updateModule(id: string, module: ModuleInput): Observable<StudyModule> {
    return this.http.put<StudyModule>(`${this.apiUrl}/${id}`, module);
  }

  deleteModule(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}