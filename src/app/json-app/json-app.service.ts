import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JsonApp } from './json-app';

@Injectable({
    providedIn: 'root'
})
export class JsonAppService {

    baseUrl: string = "http://localhost:8080/api/apps";
    constructor(private http: HttpClient) { }

    getApps(): Observable<JsonApp[]>{
        return this.http.get<JsonApp[]>(this.baseUrl)
    }

    createJsonApp(jsonApp: JsonApp): Observable<JsonApp>{
        return this.http.post<JsonApp>(this.baseUrl, jsonApp);
    }

    deleteJsonApp(appName: string): Observable<any>{
        return this.http.delete<any>(this.baseUrl + "/" + appName);
    }

    getApp(appName: string): Observable<JsonApp>{
        return this.http.get<JsonApp>(this.baseUrl + "/" + appName);
    }

    updateApp(jsonApp: JsonApp): Observable<JsonApp>{
        var currentUrl = this.baseUrl + "/" + jsonApp.appName;
        console.log(currentUrl);
        return this.http.put<JsonApp>(currentUrl, jsonApp);
    }

}
