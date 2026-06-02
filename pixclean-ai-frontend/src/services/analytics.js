import {
  ENABLE_ANALYTICS
} from "../config/environment";

export const trackEvent =
  (eventName, data = {}) => {
    if (!ENABLE_ANALYTICS) {
      return;

    }

    console.log(
      "[Analytics]",
      eventName,
      data
    );
  };
