import { Injectable } from '@angular/core';
import { Certificado } from '../interfaces/certificados';

@Injectable({
  providedIn: 'root'
})
export class CertificadoService {

  certificados: Certificado[] = [];

  constructor() { }

  adicionarCertificados(certificado: Certificado) {
    this.certificados.unshift({...certificado});
    localStorage.setItem('certificados', JSON.stringify(this.certificados));
    console.log('Certificado adicionado:',this.certificados);
  }
}
