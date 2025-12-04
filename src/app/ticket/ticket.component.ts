import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TicketService } from '../servicios/ticket.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ticket.component.html',
  styleUrls: ['./ticket.component.css']
})
export class TicketComponent implements OnInit {

  ticket: any = null;
  idCompra!: number;
  pdfUrl!: SafeResourceUrl;
  cargando: boolean = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private ticketService: TicketService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.idCompra = Number(this.route.snapshot.paramMap.get('id'));

    this.ticketService.obtenerPorCompra(this.idCompra).subscribe({
      next: (ticket) => {
        this.ticket = ticket;
        const url = `http://localhost/api_proyecto/public/tickets/ticket_${ticket.numero_ticket}.pdf`;
        this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se encontró el ticket para esta compra.';
        this.cargando = false;
      }
    });
  }

  // Método para descargar el PDF
  descargarPDF(): void {
    if (!this.ticket) return;

    this.ticketService.descargar(this.ticket.numero_ticket).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        window.open(url, '_blank');
      },
      error: (err) => {
        console.error('Error al descargar el PDF', err);
      }
    });
  }
}
