import { type FallbackProps } from 'react-error-boundary';

import { Error500 } from '../Error/500';

export const MinimalErrorFallback: React.FC<FallbackProps> = () => {
  return <Error500 />;
};

export default MinimalErrorFallback;
