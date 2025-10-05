import { Component, OnInit } from '@angular/core';
import { JsonApp } from '../json-app';
import { JsonAppService } from '../json-app.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-json-app-list',
  templateUrl: './json-app-list.component.html',
  styleUrls: ['./json-app-list.component.css']
})
export class JsonAppListComponent implements OnInit {

  jsonApps: Array<JsonApp> = [];
  filteredApps: Array<JsonApp> = [];
  constructor(private jsonAppService: JsonAppService, private router: Router) {}

  getJsonApps(): void{
    this.jsonAppService.getApps().subscribe((jsonApps) => {
        this.jsonApps = jsonApps;
        this.filteredApps = jsonApps;
    });
  }

  ngOnInit() {
    this.getJsonApps();
  }

  redirectToCreate() {
    this.router.navigate(['/create']);
  }

  onDelete(appName: string){
    this.jsonAppService.deleteJsonApp(appName).subscribe({
      next: (response) => {
        this.getJsonApps();
      },
      error: (error) => {
        if(error.status === 404){
          alert("App " + appName + " not found");
        }
        else{
          alert("Unexpected Message");
        }
      }
      
    });
  }

  onUpdate(appName: string){
    this.router.navigate(['/update', appName]);
  }

  filterApps(appName?: any): void{
    if(appName == null) appName = "";
    appName = appName.trim().toLocaleLowerCase();
    console.log("Filter by: " + appName);
    this.filteredApps = this.jsonApps.filter(app => app.appName.toLowerCase().includes(appName));
  }

}
