import { ApplicationConfig, provideBrowserGlobalErrorListeners, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { HttpClientInMemoryWebApiModule } from 'angular-in-memory-web-api';

import { routes } from './app.routes';
import { InMemoryDataService } from './core/in-memory-data.service';

/**
 * Application Configuration
 * 
 * This is where we register app-wide providers (services available everywhere).
 * 
 * provideRouter(routes) — Enables the Angular router with our routes
 * provideHttpClient()   — Makes HttpClient available for injection
 * HttpClientInMemoryWebApiModule — Intercepts HTTP requests and returns
 *   fake data from InMemoryDataService instead of hitting a real server.
 *   Remove this line when switching to a real backend API.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    // In-memory web API — simulates a REST backend
    // dataEncapsulation: false means the response body is the data directly
    // (not wrapped in a { data: ... } object)
    importProvidersFrom(
      HttpClientInMemoryWebApiModule.forRoot(InMemoryDataService, {
        dataEncapsulation: false,
        delay: 300  // Simulate 300ms network delay so we can see loading states
      })
    )
  ]
};
