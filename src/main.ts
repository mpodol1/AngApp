import { platformBrowser } from '@angular/platform-browser';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppModule } from './app/app-module';
import { AppSquareComponent } from './app/square.component';

bootstrapApplication(AppSquareComponent)
  .catch(err => console.error(err));
platformBrowser().bootstrapModule(AppModule, {
  
})
  .catch(err => console.error(err));
