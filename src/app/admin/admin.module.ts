import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutModule } from './layout/layout.module';
import { ComponentsModule } from './components/components.module';
import { DialogModule } from '../dialogs/dialog.module';

@NgModule({
  declarations: [],  // Eğer AdminModule içerisinde herhangi bir component varsa, burada eklenmeli
  imports: [
    CommonModule,
    LayoutModule,
    ComponentsModule,
    DialogModule
  ],
  exports: [
    LayoutModule,  // Dışarıya sadece LayoutModule'i export ediyorsunuz
    DialogModule
  ]
})
export class AdminModule { }
