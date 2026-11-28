import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import posthog from '../../lib/posthog';

export const PageViewTracker: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // The deferred client queues this until posthog-js finishes loading.
    posthog.capture('$pageview');
  }, [location.pathname, location.search]);

  return null;
};
