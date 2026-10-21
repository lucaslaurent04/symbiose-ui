import { Injectable } from '@angular/core';
import { EqualUIService } from './eq.service';


@Injectable({
  providedIn: 'root'
})
export class EnvService {

    private readonly equal: EqualUIService;

    constructor(equal?: EqualUIService) {
        this.equal = equal ?? new EqualUIService();
    }

    /**
     *
     * @returns Promise
     */
    public getEnv() {
        return this.equal.getEnv();
    }

    public setEnv(property: string, value: any) {
        this.equal.setEnv(property, value);
    }

}
