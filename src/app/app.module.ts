import { APP_INITIALIZER, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { PortifolioComponent } from './app.component';
import { EmptyRouteComponent } from './empty-route/empty-route.component';
@NgModule({
  declarations: [PortifolioComponent, EmptyRouteComponent],
  imports: [BrowserModule, AppRoutingModule],
  providers: [],
  bootstrap: [PortifolioComponent],
})
export class AppModule {}
