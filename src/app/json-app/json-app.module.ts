import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { JsonAppListComponent } from './json-app-list/json-app-list.component';
import { JsonAppCreateComponent } from './json-app-create/json-app-create.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  exports: [JsonAppListComponent],
  declarations: [			
      JsonAppListComponent,
      JsonAppCreateComponent
   ]
})
export class JsonAppModule { }
