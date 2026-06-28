import type { LangDictionaryEnum } from '../types';

import auth from './auth';
import menu from './menu';
import common from './common';
import errors from './errors';
import boUsers from './boUsers';
import appUsers from './appUsers';
import devTools from './devTools';
import chat from './chat';

export default {
  ...common,
  ...menu,
  ...auth,
  ...boUsers,
  ...appUsers,
  ...devTools,
  ...errors,
  ...chat,
} as Record<LangDictionaryEnum, string>;
