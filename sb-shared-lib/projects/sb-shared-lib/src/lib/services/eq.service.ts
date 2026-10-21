import { Injectable } from '@angular/core';

// `EventsListener.js` (from `equal.bundle.js`) is exported in webpack.config.js as 'eQ' var
declare global {
  interface Window {
    eQ: any;
    __symbioseEqualUI?: any;
  }
}

@Injectable({
  providedIn: 'root'
})

export class EqualUIService {

    private readonly eq: any;

    constructor() {
        this.eq = window.__symbioseEqualUI ??= new window.eQ('eq-listener');
    }

    /**
     * Wait until the shared eQual UI runtime has initialized its environment,
     * user and event handlers.
     */
    public async ready(): Promise<void> {
        await this.eq?.ready?.();
    }

    public async getEnv(): Promise<any> {
        await this.ready();
        return this.eq.getEnv();
    }

    public setEnv(property: string, value: any): void {
        this.eq.setEnv(property, value);
    }

    /**
     * Return the user loaded during initialization of the shared runtime.
     */
    public async getUser(): Promise<any> {
        await this.ready();

        const error = this.eq.getUserError?.();
        if(error) {
            throw error;
        }

        return this.eq.getUser();
    }

    /**
     * Explicitly reload the shared user after sign-in or another auth change.
     */
    public async refreshUser(): Promise<any> {
        await this.ready();
        return this.eq.refreshUser();
    }

    /**
     * Reset the user held by the shared runtime after sign-out.
     */
    public async clearUser(): Promise<void> {
        await this.ready();
        this.eq.clearUser();
    }

    public async open(context: any) {
        // request context opening from an external service
        return await this.eq.open(context, true);
    }

    public async popup(context: any, domContainerSelector: string = 'body') {
        await this.eq.popup(context, domContainerSelector);
    }

    public async closeAll() {
        // request closing all contexts from an external service
        return await this.eq.closeAll(true);
    }

    public addSubscriber(events: string[], callback: (context:any) => void) {
        this.eq.addSubscriber(events, callback);
    }

    /**
     * Retrieve a JQuery object for action button (if any) from a given view.
     * @param entity
     * @param view_id
     * @returns JQuery
     */
    public async getActionButton(entity: string, view_id: string, domain: any[]) {
        return await this.eq.getActionButton(entity, view_id, domain);
    }

    /**
     * Provide ApiService to allow sharing the Views and Translations cache.
     * @returns The instance of eQ ApiService.
     */
    public getApiService() {
        return this.eq.getApiService();
    }

    /**
     * Provide TranslationService to allow resolving view items translations.
     * @returns The instance of eQ TranslationService.
     */
    public getTranslationService() {
        return this.eq.getTranslationService();
    }

    /**
     * Return the translations owned and cached by the shared equal-ui runtime.
     */
    public async getTranslations(lang: string): Promise<Record<string, string>> {
        await this.ready();

        const translationService = this.getTranslationService();
        return translationService?.getTranslations?.(lang) ?? {};
    }
}
