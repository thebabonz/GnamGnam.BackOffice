export default {
  landing: () => '/',
  unauthorized: () => '/u',
  auth: {
    base: () => '/auth',
    login: () => '/auth/login',
    changeTemporaryPsw: () => '/auth/change-psw',
    forgotPsw: () => '/auth/forgot-psw',
    resetPsw: (tkn = ':tkn') => `/auth/reset-psw/${tkn}`,
  },
  app: {
    main: () => '/app',
    appUsers: {
      table: () => '/app/app-users',
      edit: (id = ':id') => `/app/app-users/edit/${id}`,
      add: () => '/app/app-users/add',
    },
    recipes: {
      table: () => '/app/recipes',
      // edit: (id = ':id') => `/app/recipes/edit/${id}`,
      // add: () => '/app/recipes/add',
    },
    recipesExtractionTasks: {
      table: () => '/app/recipe-extraction-tasks',
    },
    boUsers: {
      table: () => '/app/bo-users',
      edit: (id = ':id') => `/app/bo-user/edit/${id}`,
      add: () => '/app/bo-user/add',
    },
    templates: {
      table: () => '/app/templates',
      edit: (id = ':id') => `/app/templates/edit/${id}`,
      add: () => '/app/templates/add',
    },
    recipeExtrackTasks: {
      table: () => '/app/recipe-extract-tasks',
    },
    devTools: {
      db: () => '/app/dev-tools/db',
    },
  },
};
