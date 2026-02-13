import { createRoot } from 'react-dom/client';
import { ErrorBoundary } from 'react-error-boundary';

import AppContainer from './AppContainer.tsx';
import './index.css';
import { Error500 } from './pages/Error/500/index.tsx';
import { MinimalErrorFallback } from './pages/ErrorFallback/Minimal.tsx';

function initializeApp() {
  console.log('Inside => initializeApp Function');
  // Get the root element
  const rootElement = document.getElementById('root');

  // If root element doesn't exist, render the error message directly to body
  if (!rootElement) {
    // Create a container for our error message
    const errorContainer = document.createElement('div');
    document.body.appendChild(errorContainer);

    // Create a new root for our error message
    const errorRoot = createRoot(errorContainer);
    errorRoot.render(<Error500 errorMessage='Root Element Not Found' />);

    // Don't proceed with normal app initialization
    return;
  }

  // If we have the root element, proceed with normal initialization
  const root = createRoot(rootElement);

  // Custom error logger (could integrate with an error monitoring tool here
  const logError = (error: Error, info: React.ErrorInfo): void => {
    console.error('Runtime error:', error);
    console.error('Component stack:', info.componentStack);
    // You could send this to an error tracking service
  };

  // Render the main app inside an ErrorBoundary
  root.render(
    <ErrorBoundary
      FallbackComponent={MinimalErrorFallback}
      onError={logError}
      onReset={() => {
        // Add any reset logic here
        console.log('Attempting to recover from error...');
      }}
    >
      <AppContainer />
    </ErrorBoundary>,
  );
}

// Start the application initialization
initializeApp();

//* 2nd way
// import invariant from 'tiny-invariant';
// invariant(rootElement,'Root Not Found');

// const rootElement = document.getElementById('root');
// if (!rootElement) throw new Error('Failed to find the root element');

// const root = createRoot(rootElement);
// root.render(<AppContainer />);
