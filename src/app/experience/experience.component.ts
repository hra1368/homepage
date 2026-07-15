import { Component, OnInit } from '@angular/core';
import { FetechService } from '../service/fetech.service';
import { Observable } from 'rxjs';
import { TranslateService } from '../service/translate.service';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.css']
})
export class ExperienceComponent implements OnInit {

  experiences: Observable <any>;
  teaching: Observable <any>;
  working: Observable <any>;
  conferences: Observable <any>;
  constructor(private experienceserver: FetechService, private  translate: TranslateService, private titleService: Title,private meta: Meta ) { }

  ngOnInit() {
    if (this.translate.lang === 'fa')
    {
      this.titleService.setTitle('تجربه ها');
      this.meta.updateTag({ name: 'description', content: 'تجربه های حمید رضا عبدی' });
      this.meta.updateTag({ name: 'author', content: 'حمیدرضا عبدی' });
      this.meta.updateTag({ name: 'keywords', content: 'تجربه، تحقیقاتی، آموزشی، کاری، کارگاه‌ها و همایش‌' });
    } else {
      this.titleService.setTitle('Experience');
      this.meta.updateTag({ name: 'description', content: 'Experience Of Hamidreza Abdi' });
      this.meta.updateTag({ name: 'author', content: 'Hamidreza Abdi' });
      this.meta.updateTag({ name: 'keywords', content: 'Experience, Research , Teaching , Working , Conferences , Workshops' });
    }
    this.experiences = this.experienceserver.getAllExperience();
    this.teaching = this.experienceserver.getAllTeaching();
    this.working = this.experienceserver.getAllWorking();
    this.conferences = this.experienceserver.getAllConferences();
  }

  isPersian() {
    return  (this.translate.lang === 'fa');
  }

}
