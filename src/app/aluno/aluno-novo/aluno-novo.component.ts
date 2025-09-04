import { Component } from '@angular/core';
import {MatCardSubtitle, MatCardTitle} from '@angular/material/card';
import {MatDivider} from '@angular/material/divider';
import {MatFormField, MatHint, MatInput, MatLabel, MatSuffix} from '@angular/material/input';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {Router} from '@angular/router';
import {MatDialog} from '@angular/material/dialog';
import {ConfirmDialogComponent, ConfirmDialogData} from '../../confirm-dialog/confirm-dialog.component';
import {Aluno} from '../../models/aluno.model';
import {MatIcon} from '@angular/material/icon';
import {StudentService} from '../../services/student.service';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerModule,
  MatDatepickerToggle
} from '@angular/material/datepicker';
import {MatNativeDateModule} from '@angular/material/core';

@Component({
  selector: 'app-aluno-novo',
  imports: [
    MatCardSubtitle,
    MatCardTitle,
    MatDivider,
    MatFormField,
    MatIcon,
    MatInput,
    MatLabel,
    ReactiveFormsModule,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatHint,
    MatSuffix,
    FormsModule,
    MatNativeDateModule,
    MatDatepickerModule,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatDatepicker
  ],
  templateUrl: './aluno-novo.component.html',
  styleUrl: './aluno-novo.component.css'
})
export class AlunoNovoComponent {

  aluno: Aluno = {} as Aluno;

  constructor(private alunoService: StudentService, private router: Router, private dialog: MatDialog) { }

  inserirAluno() {

    const dialogData: ConfirmDialogData = {
      title: 'Confirmar inclusão',
      message: `Tem certeza que deseja incluir o aluno "${this.aluno.nome}"?`,
      confirmText: 'Sim, incluir',
      cancelText: 'Cancelar',
      confirmColor: 'secondary'
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.alunoService.createAluno(this.aluno).subscribe({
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

}
