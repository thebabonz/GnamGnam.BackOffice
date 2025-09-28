type UnauthPageContextInitType = {
  contentOnRight?: boolean;
  landingText?: string;
};

export type UnauthPageContextType = {
  init: (data: UnauthPageContextInitType) => void;
};
