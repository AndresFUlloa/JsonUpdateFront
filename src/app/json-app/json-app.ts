export class JsonApp {
    
    appName: string;
    appData: AppData;

    constructor(
        appName: string,
        appData: AppData
    ){
        this.appName = appName;
        this.appData = appData
    }

}

export class AppData{
    appPath: string;
    appOwner: string;
    isValid: boolean;

    constructor(appPath: string, appOwner: string, isValid: boolean){
        this.appPath = appPath;
        this.appOwner = appOwner;
        this.isValid = isValid;
    }
}
