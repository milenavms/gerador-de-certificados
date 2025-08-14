import { Injectable } from '@angular/core';
import { Certificado } from '../interfaces/certificados';

@Injectable({
  providedIn: 'root'
})
export class CertificadoService {

  certificados: Certificado[] = [];

  constructor() { }

  adicionarCertificados(certificado: Certificado) {
    this.certificados.push({...certificado});
    console.log('Certificado adicionado:',this.certificados);
  }
}
