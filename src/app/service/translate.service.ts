import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Subject, Observable } from 'rxjs';
import { last } from 'rxjs/operators';

@Injectable()
export class TranslateService {

  data: any = {};
  lang = 'en';
  _subject: Subject<string>;
   change : Subject<string>;
  constructor(private http: HttpClient) {
    this._subject = new Subject<string>();
    this.change = new Subject<string>();
  }

  use(lang: string): Promise<{}> {
    this.change.next();
    this._subject.pipe(last());
    return new Promise<{}>((resolve, reject) => {
      const langPath = `assets/i18n/${lang || 'en'}.json`;
      this.http.get<{}>(langPath).subscribe(
        translation => {
          this.data = Object.assign({}, translation || {});
          resolve(this.data);
        },
        error => {
          this.data = {};
          resolve(this.data);
        }
      );
    });
  }
}
