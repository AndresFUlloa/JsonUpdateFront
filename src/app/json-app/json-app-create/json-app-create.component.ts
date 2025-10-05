import { Component, OnInit } from '@angular/core';
import { JsonAppService } from '../json-app.service';
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Router } from '@angular/router';
import { JsonApp, AppData } from '../json-app';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-json-app-create',
  templateUrl: './json-app-create.component.html',
  styleUrls: ['./json-app-create.component.css']
})
export class JsonAppCreateComponent implements OnInit {

  jsonAppForm!: FormGroup;
  isEditMode = false;

  constructor(
    private route: ActivatedRoute,
    private jsonAppService: JsonAppService,
    private router: Router,
    private formBuilder: FormBuilder ) {
  }

  ngOnInit() {
    this.jsonAppForm = this.formBuilder.group({
      appName: ["", [Validators.required, Validators.minLength(2)]],
      appData: this.formBuilder.group({
        appPath: ["", [Validators.required, Validators.minLength(2)]],
        appOwner: ["", [Validators.required, Validators.minLength(2)]],
        isValid: [false, [Validators.required]]
      })
    });

    const appName = this.route.snapshot.paramMap.get('appName');
    if (appName) {
      this.isEditMode = true;
      this.loadAppData(appName);
    }
    console.log(this.isEditMode);
  }

  loadAppData(appName: string) {
    this.jsonAppService.getApp(appName).subscribe({
      next: (app) => {
        this.jsonAppForm.patchValue(app);
      },
      error: (err) => console.error('Error cargando app:', err)
    });
  }

  createJsonApp(){
    const formData = this.jsonAppForm.value;
    console.info(formData);
    const appData = new AppData(
      formData.appData.appPath,
      formData.appData.appOwner,
      formData.appData.isValid
    );

    const jsonApp = new JsonApp(formData.appName, appData);

    console.info("The json app was created: ", jsonApp)
    if(!this.isEditMode){
        this.jsonAppService.createJsonApp(jsonApp).subscribe({
        next: (response) => {
          console.log('App creada exitosamente:', response);
          this.router.navigate(['/']); // Redirige a la lista
        },
        error: (error) => {
          console.error('Error creating app:', error);
          if(error.status === 400 && error.error?.title === "Invalid Data"){
            this.jsonAppForm.get('appName')?.setErrors({appExists: true});
          }
          else{
            alert("Unexpect server error");
          }
        }
      });
    }
    else{
      this.jsonAppService.updateApp(jsonApp).subscribe({
        next: (response) => {
          this.router.navigate(['/']);
        },
        error: (err) => {
          console.error('Error updating app', err);
          if(err.status === 404){
            alert("App " + jsonApp.appName + " not found");
          }
          else{
            alert("Unexpect error");
          }
        }
      });
    }
    
  }

  cancelCreation(){
   this.jsonAppForm.reset();
   this.router.navigate(['/']); // Redirige a la lista
}

}
