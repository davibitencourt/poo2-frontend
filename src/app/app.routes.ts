import { Routes } from '@angular/router';
import { CursoEditarComponent } from './curso-editar/curso-editar.component';
import { CursoNovoComponent } from './curso-novo/curso-novo.component';
import { CursoComponent } from './curso/curso.component';
import { HomeComponent } from './home/home.component';
import {AlunoComponent} from './aluno/aluno-component/aluno.component';
import {AlunoEditarComponent} from './aluno/aluno-editar/aluno-editar.component';
import {AlunoNovoComponent} from './aluno/aluno-novo/aluno-novo.component';

export const routes: Routes = [
    { path: 'home', component: HomeComponent },
    { path: 'aluno', component: AlunoComponent },
    { path: 'aluno-novo', component: AlunoNovoComponent },
    { path: 'aluno-editar/:id', component: AlunoEditarComponent },
    { path: 'curso', component: CursoComponent },
    { path: 'curso-novo', component: CursoNovoComponent },
    { path: 'curso-editar/:id', component: CursoEditarComponent },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '**', redirectTo: 'home' },
];
