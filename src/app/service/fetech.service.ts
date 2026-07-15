import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class FetechService {


  constructor(private httpclient: HttpClient) {

  }
  getAllSkill(): Observable <any> {
    return this.getData('assets/data/skill.json');
  }
  getAllExperience(): Observable <any> {
    return this.getData('assets/data/experience.json');
  }
  getAllTeaching(): Observable <any> {
    return this.getData('assets/data/teaching.json');
  }
  getAllWorking(): Observable <any> {
    return this.getData('assets/data/working.json');
  }
  getAllConferences(): Observable <any> {
    return this.getData('assets/data/conferences.json');
  }
  getAllHonor(): Observable <any> {
    return this.getData('assets/data/honor.json');
  }
  getAllImages(): Observable <any> {
    return this.getData('assets/data/gallery.json');
  }
  private getData(url: string) {
    return this.httpclient.get( url).pipe(
      map(
      (res: Response) =>  res
    )
  );
  }
}
