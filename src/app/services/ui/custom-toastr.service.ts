import { Injectable } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { Position } from '../admin/alertify.service';

@Injectable({
  providedIn: 'root'
})
export class CustomToastrService {

  constructor(private toastr: ToastrService) { }

  message(message: string, title: string, toasterOptions : Partial<ToasterOptions>) {
    this.toastr[toasterOptions.messageType](message, title, {
      positionClass: toasterOptions.position
    });
  }
}

export class ToasterOptions{
  messageType : ToastrMessageType;
  position :ToastrPosition
}

export enum ToastrMessageType {
  Success = "success",
  Error = "error",
  Warning = "warning",
  Info = "info"
}

export enum ToastrPosition {
  TopRight = "toast-top-right",
  BottomRight = "toast-bottom-right",
  BottomLeft = "toast-bottom-left",
  TopCenter = "toast-top-center",
  TopLeft = "toast-top-left",
  TopFullWidth = "toast-top-full-width",
  BottomCenter = "toast-bottom-center",
  BottomFullWidth = "toast-bottom-full-width"
}
