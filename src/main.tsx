import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/styles/index.css'
import { RoutesComponent } from './routes/roots';
import { BrowserRouter } from 'react-router-dom';
import { Theme } from '@radix-ui/themes';
import "@radix-ui/themes/styles.css";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme>
    <BrowserRouter>
      <RoutesComponent />
    </BrowserRouter>
    </Theme>
  </StrictMode>,
);
