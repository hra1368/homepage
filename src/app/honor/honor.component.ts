import { Component, OnInit } from '@angular/core';
import { FetechService } from '../service/fetech.service';
import { TranslateService } from '../service/translate.service';
import { Observable } from 'rxjs';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-honor',
  templateUrl: './honor.component.html',
  styleUrls: ['./honor.component.css']
})
export class HonorComponent implements OnInit {
  honors: Observable <any>;
  constructor(private experienceserver: FetechService, private  translate: TranslateService, private titleService: Title,private meta: Meta ) { }

  ngOnInit() {

    if (this.translate.lang === 'fa')
    {
      this.titleService.setTitle(' افتخارات');
      this.meta.updateTag({ name: 'description', content: 'افتخارات  حمید رضا عبدی' });
      this.meta.updateTag({ name: 'author', content: 'حمیدرضا عبدی' });
      this.meta.updateTag({ name: 'keywords', content: 'افتخارات، رتبه ، المپیاد  ' });
    } else {
      this.titleService.setTitle('Honor');
      this.meta.updateTag({ name: 'description', content: 'Honor & Awards Of Hamidreza Abdi' });
      this.meta.updateTag({ name: 'author', content: 'Hamidreza Abdi' });
      this.meta.updateTag({ name: 'keywords', content: 'Honor , Awards, Ranked,Achieving,Olympiad ' });
    }
    this.honors = this.experienceserver.getAllHonor();
  }

  isPersian() {
    return  (this.translate.lang === 'fa');
  }



}
