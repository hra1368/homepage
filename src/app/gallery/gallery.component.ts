import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { FetechService } from '../service/fetech.service';
import { Title, Meta } from '@angular/platform-browser';
import { TranslateService } from '../service/translate.service';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css']
})
export class GalleryComponent implements OnInit {
  images: Observable <any>;
  gallery: any;
  constructor(private translate: TranslateService,private experienceserver: FetechService,private titleService: Title,private meta: Meta ) {
   }

  ngOnInit() {
    if (this.translate.lang === 'fa')
    {
      this.titleService.setTitle('آلبوم تصاویر');
      this.meta.updateTag({ name: 'description', content: 'آلبوم تصاویر  حمید رضا عبدی' });
      this.meta.updateTag({ name: 'author', content: 'حمیدرضا عبدی' });
      this.meta.updateTag({ name: 'keywords', content: 'آلبوم تصاویر، دوستان، آشنایان' });
    } else {
      this.titleService.setTitle('Gallery');
      this.meta.updateTag({ name: 'description', content: 'Gallery Of Hamidreza Abdi' });
      this.meta.updateTag({ name: 'author', content: 'Hamidreza Abdi' });
      this.meta.updateTag({ name: 'keywords', content: 'Gallery, Family, friends' });
    }
    this.images = this.experienceserver.getAllImages();
    this.images.subscribe(
        (ims) => {
          this.gallery = new Array();
          let i = 0;
          let pic = new Array();
          for (let im of ims) {
            pic.push(im);
              //this.gallery[i / 3].push(im);
              i++;
              if (i >= 3) {
                this.gallery.push(pic);
                pic = new Array();
                i = 0;

              }
          }
          if ( i < 3 ) {
           this.gallery.push(pic);
          }
      }
    );

  }

}
