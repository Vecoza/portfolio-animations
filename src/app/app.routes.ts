import { Routes } from '@angular/router';
import { PhoneMorphSectionComponent } from './phone-morph/phone-morph-section.component';
import { ContactExperiencePageComponent } from './phone-morph/components/contact-experience-page/contact-experience-page.component';


export const routes: Routes = [
  {
    path: '',
    component: PhoneMorphSectionComponent,
  },
  {
    path: 'connect',
    component: ContactExperiencePageComponent,
  },
];