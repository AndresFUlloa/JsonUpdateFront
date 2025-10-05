import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { JsonAppCreateComponent } from './json-app/json-app-create/json-app-create.component';
import { JsonAppListComponent } from './json-app/json-app-list/json-app-list.component';

const routes: Routes = [
  {
    path: 'create',
    component: JsonAppCreateComponent
  },
  {
    path: 'update/:appName',   // 👈 nueva ruta con parámetro
    component: JsonAppCreateComponent
  },
  {
    path: '',
    component: JsonAppListComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
