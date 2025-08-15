import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SecundaryButtonComponent } from "../../_components/secundary-button/secundary-button.component";
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CertificadoService } from '../../_services/certificado.service';
import { Certificado } from '../../interfaces/certificados';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-certificado',
  imports: [SecundaryButtonComponent, RouterLink],
  templateUrl: './certificado.component.html',
  styleUrl: './certificado.component.css'
})
export class CertificadoComponent implements OnInit {
  id: string | null = null;
  certificado: Certificado | undefined;

  @ViewChild('certificadoContainer') certificadoRefElement!: ElementRef;
  constructor(private certificadoService: CertificadoService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = params.get('id');
      this.certificado = this.certificadoService.certificados.find(c => c.id === this.id);

    });
  }

  downloadCertificado() {

    if (!this.certificado == undefined) {
      return;
    }
    const certificadoElement = this.certificadoRefElement.nativeElement;
    const options = {
      backgroundColor: '#fff',
      scale: 2,
      useCORS: true
    };

    html2canvas(certificadoElement, options).then(canvas => {
      const link = document.createElement('a');
      link.href = canvas.toDataURL('image/png');
      link.download = `certificado-${this.certificado?.nome.replaceAll(' ', '_')}.png`;
      link.click();
    });
  }

}
