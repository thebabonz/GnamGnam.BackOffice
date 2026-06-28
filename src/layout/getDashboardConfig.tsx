import type { NavDataType } from 'src/design';

import { useMemo } from 'react';

import urlUtils from 'src/utilities/urlUtils';
import { useTranslate, LangDictionaryEnum } from 'src/locales';

import { BoUserIcon, AppUserIcon, DevToolsIcon, RecipeIcon, RecipeExtractionTasksIcon } from 'src/components/common/icons';

export default (): NavDataType => {
  const { t } = useTranslate();
  const data = useMemo<NavDataType>(
    () => [
      {
        subheader: t(LangDictionaryEnum.MENU_APP_TITLE),
        items: [
          { title: t(LangDictionaryEnum.MENU_APP_USER_TITLE), path: urlUtils.app.appUsers.table(), icon: <AppUserIcon /> },
          { title: t(LangDictionaryEnum.MENU_APP_RECIPE_TITLE), path: urlUtils.app.recipes.table(), icon: <RecipeIcon /> },
          {
            title: t(LangDictionaryEnum.MENU_APP_RECIPE_EXTRACTION_TASKS_TITLE),
            path: urlUtils.app.recipesExtractionTasks.table(),
            icon: <RecipeExtractionTasksIcon />,
          },
        ],
      },
      {
        subheader: t(LangDictionaryEnum.MENU_BO_TITLE),
        items: [{ title: t(LangDictionaryEnum.MENU_BO_USER_TITLE), path: urlUtils.app.boUsers.table(), icon: <BoUserIcon /> }],
      },
      {
        subheader: t(LangDictionaryEnum.MENU_DEVTOOLS_TITLE),
        // roles: [UserRoleEnum.SUPER_ADMIN_DEV],
        visible: true,
        items: [
          {
            title: t(LangDictionaryEnum.MENU_DB_TITLE),
            path: urlUtils.app.devTools.db(),
            icon: <DevToolsIcon />,
            visible: true,
          },
        ],
      },
    ],
    []
  );

  // const retFilteredItems = data.map((o) => {
  //   o.items = o.items.filter((i) => (i.roles == null || i.roles.includes(user.role)) && i.visible);
  //   return o;
  // });
  // const retFiltered = retFilteredItems.filter((o) => (o.roles == null || o.roles.includes(user.role)) && o.visible && o.items.length > 0);
  //
  // return retFiltered;

  return data;
};
