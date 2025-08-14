import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./_components/navbar/navbar.component";
import { BaseUiComponent } from "./_components/base-ui/base-ui.component";
import { CertificadoService } from './_services/certificado.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, BaseUiComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'projeto-gerador-certificados';

  constructor(private certificadoService: CertificadoService) { }

  ngOnInit(): void {
    const certificados = localStorage.getItem('certificados');

    this.certificadoService.certificados = certificados ? JSON.parse(certificados) : [];
    console.log('Certificados carregados do localStorage:', this.certificadoService.certificados);
  }
}
