import { bootstrapApplication } from '@angular/platform-browser';
import { RemindersComponent } from './app/reminders/reminders';

bootstrapApplication(RemindersComponent)
  .catch(err => console.error(err));
