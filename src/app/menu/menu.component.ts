import { Component, OnInit, Inject } from '@angular/core';
import { TranslateService } from '../service/translate.service';
import { DOCUMENT } from "@angular/common";
import * as moment from 'jalali-moment';
import { Router } from '@angular/router';


@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  last: string;
  dt: string;
  updatedt: string;
  pullstring: String;
  CVlink: string;
  out="en";
  constructor(private router: Router,public translate: TranslateService,@Inject(DOCUMENT) private document) {
    this.last = '2019/11/20';
    this.CVlink = '../assets/cv/english.pdf';

  }

  ngOnInit() {
    this.dt = this.stringDate(moment().format('YYYY/MM/DD'));
    this.updatedt = this.stringDate(this.last);
    this.pullstring = 'pull-right';
    this.CVlink = '../assets/cv/english.pdf';
    this.translate.change.subscribe(x=>{
      console.log(this.translate.lang);
      const path=this.router.url;
      this.dt = this.stringDate(moment().format('YYYY/MM/DD'));
      this.updatedt = this.stringDate(this.last);
      if (this.translate.lang === 'fa')
      {
        this.out = path.replace("fa", "en");
        this.document.getElementById('app-theme').setAttribute('href', '../assets/fa/css/theme.css');
        this.document.getElementById('app-global').setAttribute('href', '../assets/fa/css/global-plugins.css');
        // this.document.getElementById('app-green').setAttribute('href', '../assets/fa/css/colors/green.css');
        this.document.getElementById('default-scheme').setAttribute('dir', 'rtl');
        this.pullstring = 'pull-left';
        this.CVlink = '../assets/cv/persian.pdf';
      } else {
        this.out = path.replace("en", "fa");
        this.document.getElementById('app-theme').setAttribute('href', '../assets/css/theme.css');
        this.document.getElementById('app-global').setAttribute('href', '../assets/css/global-plugins.css');
        // this.document.getElementById('app-green').setAttribute('href', '../assets/css/colors/green.css');
        this.document.getElementById('default-scheme').setAttribute('dir', 'ltr');
        this.pullstring = 'pull-right';
        this.CVlink = '../assets/cv/english.pdf';
  
      }
      if(!(this.out.includes("fa") || this.out.includes("en"))){ this.out ="en";} 
    })
    

  }


  ChangeLang() {
    this.translate.lang = (this.translate.lang === 'en' ? 'fa' : 'en');
    this.translate.use(this.translate.lang);

  }
  stringDate(value: any): any {
    let MomentDate = moment(value, 'YYYY/MM/DD');
    if ( this.translate.lang === 'fa') {
      return MomentDate.locale('fa').format('YYYY/M/D');
    } else {
      return value;
    }
  }
}
