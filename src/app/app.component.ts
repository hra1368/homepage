import { Component, OnInit, Inject } from '@angular/core';
import { DOCUMENT } from "@angular/common";
import { Router, NavigationEnd } from '@angular/router';
import { TranslateService } from './service/translate.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {


  constructor(private router: Router,private translate: TranslateService) {
    router.events.subscribe((url:any) => {
      if(router.url.includes('fa')){
        this.translate.lang = 'fa';
        this.translate.use('fa');
      }else{
        this.translate.lang = 'en';
        this.translate.use('en');
      }
    });
  }

  ngOnInit(){

  }


}
