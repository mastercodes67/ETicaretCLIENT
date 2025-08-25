import {
  Directive,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  Renderer2
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { DeleteDialogComponent } from 'src/app/dialogs/delete-dialog/delete-dialog.component';
import { HttpClientService } from 'src/app/services/common/http-client.service';
import { AlertifyService, MessageType, Position } from 'src/app/services/admin/alertify.service';

declare var $: any;

@Directive({
  selector: '[appDelete]'
})
export class DeleteDirective {

  @Input() id: string;
  @Input() controller: string;
  @Output() callback: EventEmitter<any> = new EventEmitter<any>();

  constructor(
    private element: ElementRef,
    private renderer: Renderer2,
    private httpClientService: HttpClientService,
    private dialog: MatDialog,
    private alertifyService: AlertifyService
  ) {
    const img = this.renderer.createElement('img');
    this.renderer.setAttribute(img, 'src', 'assets/delete (1).png');
    this.renderer.setStyle(img, 'cursor', 'pointer');
    this.renderer.setStyle(img, 'width', '18px');
    this.renderer.setStyle(img, 'height', '18px');
    this.renderer.appendChild(this.element.nativeElement, img);
  }

  @HostListener('click')
  async onClick() {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      width: '300px',
      data: {
        message: 'Bu ürünü silmek istediğinize emin misiniz?'
      }
    });

    dialogRef.afterClosed().subscribe( result => {
      if (result === true) {
        const td: HTMLTableCellElement = this.element.nativeElement;
         this.httpClientService.delete(
          { controllers: this.controller },  
          this.id
        );
        $(td.parentElement).fadeOut(1000, () => {
          this.alertifyService.message("ürün başarıyla silinmiştir", {
            dismissOthers: true,
            messageType: MessageType.Notify,
            position: Position.TopRight
          });
          this.callback.emit();
        });
      }
    });
  }
}
