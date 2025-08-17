import { Component } from '@angular/core';
import { CustomToastrService,  ToasterOptions,  ToastrMessageType, ToastrPosition } from './services/ui/custom-toastr.service';
import { ToastrService } from 'ngx-toastr';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { BaseComponent, SpinnerType } from './base/base.component';
import { NgxSpinnerService } from 'ngx-spinner';
declare var $ : any

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent extends BaseComponent {
  title = 'ETicaretClient';
  constructor(
    private toastrService : CustomToastrService,
    private router: Router,
    spinner: NgxSpinnerService
  ) {
    super(spinner);

    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.showSpinner(SpinnerType.BallSpinClockwiseFadeRotating);
        setTimeout(() => {
          this.hideSpinnerType(SpinnerType.BallSpinClockwiseFadeRotating);
        }, 2000);
      }
    });
  }
}
