import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { EnvService } from './env.service';


@Injectable({
    providedIn: 'root'
})
export class SharedLibInitializerService {

    private environmentPromise: Promise<any> | null = null;
    private initializations = new WeakMap<TranslateService, Promise<void>>();

    constructor(private env: EnvService) {}

    /**
     * Initialize a TranslateService instance. Its loader delegates exclusively
     * to the translation service owned by the shared equal-ui runtime.
     */
    public initialize(translate: TranslateService): Promise<void> {
        let initialization = this.initializations.get(translate);
        if(!initialization) {
            initialization = this.initializeTranslateService(translate);
            this.initializations.set(translate, initialization);
        }
        return initialization;
    }

    private async initializeTranslateService(translate: TranslateService): Promise<void> {
        // #todo - this list should match the available locales
        // translate.addLangs(["en", "fr", "nl"]);
        translate.addLangs(['en', 'fr']);

        const environment = await this.getEnvironment();
        translate.setDefaultLang(environment.lang);

        try {
            await translate.use(environment.lang).toPromise();
        }
        catch {}
    }

    private getEnvironment(): Promise<any> {
        return this.environmentPromise ??= this.env.getEnv();
    }

}
