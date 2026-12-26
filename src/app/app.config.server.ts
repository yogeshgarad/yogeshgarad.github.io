import { mergeApplicationConfig, ApplicationConfig, provideAppInitializer } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { addSeoTags } from './seo';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    // Runs at build time only, so none of this reaches the browser bundle.
    provideAppInitializer(addSeoTags),
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
