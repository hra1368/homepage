import { BrowserModule } from '@angular/platform-browser';
import { NgModule, APP_INITIALIZER } from '@angular/core';

import { AppComponent } from './app.component';
import { TranslateService } from './service/translate.service';
import { HttpClientModule } from '@angular/common/http';
import { TranslatePipe } from './service/translate.pipe';
import { MenuComponent } from './menu/menu.component';
import { RightComponent } from './right/right.component';
import { ExperienceComponent } from './experience/experience.component';
import { GalleryComponent } from './gallery/gallery.component';
import { HonorComponent } from './honor/honor.component';
import { RouterModule, Routes } from '@angular/router';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { AboutComponent } from './about/about.component';


export function setupTranslateFactory(
  service: TranslateService): Function {
  return () => service.use('en');
}
const appRoutes: Routes = [
  { path: '', redirectTo:'en/about', pathMatch: 'full' },
  { path: 'en', redirectTo:'en/about', pathMatch: 'full' },
  { path: 'fa', redirectTo:'fa/about', pathMatch: 'full' },
  { path: 'persian', redirectTo:'fa/about', pathMatch: 'full' },
  { path: 'en/about', component: AboutComponent },
  { path: 'fa/about', component: AboutComponent },
  { path: 'experience', redirectTo:'en/experience', pathMatch: 'full'},
  { path: 'en/experience', component: ExperienceComponent },
  { path: 'fa/experience', component: ExperienceComponent },
  { path: 'gallery', redirectTo:'en/gallery', pathMatch: 'full'},
  { path: 'en/gallery', component: GalleryComponent },
  { path: 'fa/gallery', component: GalleryComponent },
  { path: 'honor', redirectTo:'en/honor', pathMatch: 'full'},
  { path: 'en/honor', component: HonorComponent },
  { path: 'fa/honor', component: HonorComponent },
  { path: '**', component: PagenotfoundComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    TranslatePipe,
    MenuComponent,
    RightComponent,
    ExperienceComponent,
    GalleryComponent,
    HonorComponent,
    PagenotfoundComponent,
    AboutComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    RouterModule.forRoot(appRoutes)
  ],
  providers: [TranslateService,
    {
      provide: APP_INITIALIZER,
      useFactory: setupTranslateFactory,
      deps: [ TranslateService ],
      multi: true
    }],
  bootstrap: [AppComponent]
})
export class AppModule { }
