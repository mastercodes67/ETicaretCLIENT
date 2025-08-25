import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './admin/layout/layout.component';
import { CustomerComponent } from './admin/components/customer/customer.component';
import { CustomerModule } from './admin/components/customer/customer.module';
import { ProductsModule } from './admin/components/products/products.module';
import { OrderModule } from './admin/components/order/order.module';
import { DashboardComponent } from './admin/components/dashboard/dashboard.component';
import { HomeComponent } from './ui/components/home/home.component';
import { BasketsComponent } from './ui/components/baskets/baskets.component';
import { BasketsModule } from './ui/components/baskets/baskets.module';

const routes: Routes = [
  {path : "admin", component : LayoutComponent,children:[
    {path : "", component : DashboardComponent},
      {path : "customers",loadChildren : () => import("./admin/components/customer/customer.module").then(module => module.CustomerModule)},
      {path : "products",loadChildren : () => import("./admin/components/products/products.module").then(module => module.ProductsModule)},
      {path : "orders",loadChildren : () => import("./admin/components/order/order.module").then(module => module.OrderModule)}
  ]},
  {path : "",component : HomeComponent},
  { path: "basket", loadChildren: () => import("./ui/components/baskets/baskets.module").then(m => m.BasketsModule) },
  {path: "products",loadChildren : () => import("./ui/components/products/products.module").then(module => module.ProductsModule)},
  {path : "register", loadChildren : () => import("./ui/components/register/register.module").then(module => module.RegisterModule)},
  {path : "signin", loadChildren : () => import("./ui/components/login/login.module").then(module => module.LoginModule)},
  {path : "login", loadChildren : () => import("./ui/components/login/login.module").then(module => module.LoginModule)},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
