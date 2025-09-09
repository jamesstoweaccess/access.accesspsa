import 'react-app-polyfill/ie11';
import React from 'react';
import { createRoot } from 'react-dom/client';

import { AppContainer } from './AppContainer';
import './index.css';

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error('Root container missing in index.html');
const root = createRoot(rootElement);
root.render(
    <React.StrictMode>
        <AppContainer />
    </React.StrictMode>,
);
