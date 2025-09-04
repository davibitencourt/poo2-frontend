import {Component, OnInit, ViewChild} from '@angular/core';
import {MatCardModule, MatCardSubtitle, MatCardTitle} from '@angular/material/card';


import {Router} from '@angular/router';
import {MatDialog} from '@angular/material/dialog';
import {MatPaginator, MatPaginatorModule, PageEvent} from '@angular/material/paginator';
import {ConfirmDialogComponent, ConfirmDialogData} from '../../confirm-dialog/confirm-dialog.component';
import {Aluno} from '../../models/aluno.model';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow, MatRowDef, MatTable, MatTableModule
} from '@angular/material/table';
import {MatDivider, MatDividerModule} from '@angular/material/divider';
import {MatFormField, MatInput, MatInputModule, MatLabel} from '@angular/material/input';
import {MatIcon} from '@angular/material/icon';
import {MatIconButton} from '@angular/material/button';
import {MatSort, MatSortHeader, MatSortModule} from '@angular/material/sort';
import {StudentService} from '../../services/student.service';
import {CommonModule} from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatToolbarModule} from '@angular/material/toolbar';

@Component({
  selector: 'app-aluno-component',
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbarModule,
    MatIconButton,
    MatIcon,
    MatCardModule,
    MatDividerModule
  ],
  templateUrl: './aluno.component.html',
  styleUrl: './aluno.component.css'
})
export class AlunoComponent implements OnInit {

  alunos: Aluno[] = [];
  displayedAlunos: string[] = ['idAluno', 'nome', 'update', 'delete'];
  currentPage: number = 0;
  pageSize: number = 5;
  totalElements: number = 0;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private alunoService: StudentService, private router: Router, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.getAlunoList();
  }

  getAlunoList(page: number = 0, search: string = ''): void {
    this.alunoService.getAlunos(page, this.pageSize, search).subscribe({
      next: dados => {
        this.alunos = dados.content;
        this.totalElements = dados.totalElements;
        this.currentPage = dados.page;
      },
      error: erro => console.error(erro),
    });
  }

  filtrarAlunos(event: Event): void {
    const valor = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.getAlunoList(0, valor); // Reinicia a paginação
  }

  onPaginateChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.getAlunoList(event.pageIndex);
  }

  deletarAluno(delaluno: Aluno) {
    const dialogData: ConfirmDialogData = {
      title: 'Confirmar a exclusão',
      message: `Tem certeza que deseja excluir o aluno "${delaluno.nome}"?`,
      confirmText: 'Sim, excluir',
      cancelText: 'Cancelar',
      confirmColor: 'secondary'
    };

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: dialogData
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.alunoService.deleteAluno(delaluno.idaluno!).subscribe({
          next: () => {
            this.getAlunoList(this.currentPage);
          }
        });
      }
    });
  }

  novoAluno() {
    this.router.navigate(['/aluno-novo']);
  }

  editarAluno(aluno : Aluno) {
    this.router.navigate([`/aluno-editar/${aluno.idaluno}`]);
  }

}
