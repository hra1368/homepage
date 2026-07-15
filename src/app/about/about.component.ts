import { Component, OnInit } from '@angular/core';
import { FetechService } from '../service/fetech.service';
import { Observable } from 'rxjs';
import { Title, Meta } from '@angular/platform-browser';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {

   skills:Observable <any>;

  constructor( private skillserver: FetechService, private titleService: Title,public translate: TranslateService,private meta: Meta) { }

  ngOnInit() {
      if (this.translate.lang === 'fa')
      {
        this.titleService.setTitle(' درباره من');
        this.meta.updateTag({ name: 'description', content: 'درباره ی  حمید رضا عبدی' });
        this.meta.updateTag({ name: 'author', content: 'حمیدرضا عبدی' });
        this.meta.updateTag({ name: 'keywords', content: '   درباره، زندگی نامه، اطلاعات پایه، اطلاعات شخصی، توانایی ها، تجربه های کاری، تحصیلات        ' });
      } else {
        this.titleService.setTitle('About');
        this.meta.updateTag({ name: 'description', content: 'About Of Hamidreza Abdi' });
        this.meta.updateTag({ name: 'author', content: 'Hamidreza Abdi' });
        this.meta.updateTag({ name: 'keywords', content: 'َAbout, Bio, Basic Information, Personal Information, Skills, Work Experience, Education Attended        ' });
      }
      this.skills = this.skillserver.getAllSkill();

  }

}
