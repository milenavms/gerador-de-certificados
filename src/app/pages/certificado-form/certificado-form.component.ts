import { Component, ViewChild, viewChild } from '@angular/core';
import { SecundaryButtonComponent } from "../../_components/secundary-button/secundary-button.component";
import { PrimaryButtonComponent } from "../../_components/primary-button/primary-button.component";
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Certificado } from '../../interfaces/certificados';
import { CertificadoService } from '../../_services/certificado.service';
import { v4 as uuidv4 } from 'uuid';
import { Router } from '@angular/router';

@Component({
  selector: 'app-certificado-form',
  imports: [SecundaryButtonComponent, PrimaryButtonComponent, FormsModule, CommonModule],
  templateUrl: './certificado-form.component.html',
  styleUrl: './certificado-form.component.css'
})
export class CertificadoFormComponent {
constructor(private certificadoService: CertificadoService, private route: Router) { }

  atividade: string = '';

  @ViewChild('form') form!: NgForm;

  certificado: Certificado = {
    id: '',
    nome: '',
    atividades: [],
    dataEmissao: '',
  };

  campoInvalido(control: NgModel) {
    return control.invalid && control.touched;
  }

  formValido() {
    return this.certificado.nome?.length > 0 && this.certificado.atividades?.length > 0;
  }

  adicionarAtividade(){
    if (this.atividade.trim() === '') {
      return;
    }
    this.certificado.atividades.push(this.atividade);
    this.atividade = '';
  }

  excluirAtividade(index: number) {
    this.certificado.atividades.splice(index, 1);
  }

  submit () {
    if (!this.formValido()) {
      return
    }
    this.certificado.dataEmissao = this.dataAtual()
    this.certificado.id = uuidv4();

    this.certificadoService.adicionarCertificados(this.certificado);

    this.route.navigate(['/certificados', this.certificado.id]);

  }

  dataAtual() {
    const data = new Date();
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0'); // Janeiro é 0
    const ano = data.getFullYear();

    const dataFormatada = `${dia}/${mes}/${ano}`;
    return dataFormatada;
  }

  estadoInicialCertificado(): Certificado {
    return {
      id: '',
      nome: '',
      atividades: [],
      dataEmissao: '',
    };
  }
}
