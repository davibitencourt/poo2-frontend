import {Component, OnInit} from '@angular/core';
import {MatCardSubtitle, MatCardTitle} from '@angular/material/card';
import {MatDivider} from '@angular/material/divider';
import {MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import {ActivatedRoute, Router} from '@angular/router';
import {MatDialog} from '@angular/material/dialog';
import {ConfirmDialogComponent, ConfirmDialogData} from '../../confirm-dialog/confirm-dialog.component';
import {Aluno} from '../../models/aluno.model';
import {StudentService} from '../../services/student.service';
import {MatIcon} from '@angular/material/icon';
import {Curso} from '../../models/curso.model';
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field'
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';
@Component({
  selector: 'app-aluno-editar',
  imports: [
    MatCardSubtitle,
    MatCardTitle,
    MatDivider,
    MatFormField,
    MatIcon,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    FormsModule,
    MatSelectModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepicker
  ],
  templateUrl: './aluno-editar.component.html',
  styleUrl: './aluno-editar.component.css'
})
export class AlunoEditarComponent implements OnInit {

  aluno: Aluno = {} as Aluno;

  cursos: Curso[] = [];

  constructor(private alunoService: StudentService,
              private router: Router,
              private rotaAtiva: ActivatedRoute,
              private dialog: MatDialog) { }

  ngOnInit(): void {
    this.getAluno(this.rotaAtiva.snapshot.paramMap.get('id'));
  }

  getAluno(id: any) {
    this.alunoService.getAlunoById(id).subscribe({
      next: (dado) => {
        this.aluno = dado;
        this.getAllCursoByAlunoId(id);
      },
      error: (erro) => {
        console.error(erro);
      }
    });
  }


  atualizar() {
    const dialogData: ConfirmDialogData = {
      title: 'Confirmar atualização',
      message: `Tem certeza que deseja atualizar os dados do aluno id: "${this.aluno.idaluno}"?`,
      confirmText: 'Sim, atualizar',
      cancelText: 'Cancelar',
      confirmColor: 'primary'
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.alunoService.updateAluno(this.aluno.idaluno!, this.aluno).subscribe({
          next: () => {
            this.router.navigate(['/aluno']);
          },
          error: (err) => {
            console.error('Erro ao atualizar aluno:', err);
          }
        });
      }
    });
  }

  cancelar() {
    this.router.navigate(['/aluno']);
  }

  getAllCursoByAlunoId(alunoId: number) {
    this.alunoService.getAllCursoByAlunoId(alunoId).subscribe({
      next: dados => {this.cursos = dados},
      error: erro => console.error(erro), complete: () => {}
    })
  }
}
