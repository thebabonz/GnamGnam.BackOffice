export default {
  landing: () => "/",
  unauthorized: () => "/u",
  auth: {
    base: () => "/auth",
    login: () => "/auth/login",
    changeTemporaryPsw: () => "/auth/change-psw",
    forgotPsw: () => "/auth/forgot-psw",
    resetPsw: (tkn = ":tkn") => `/auth/reset-psw/${tkn}`,
  },
  app: {
    main: () => "/app",

    appUsers: {
      table: () => "/app/users",
      edit: (id = ":id") => `/app/user/edit/${id}`,
      add: () => "/app/user/add",
    },
    boUsers: {
      table: () => "/app/bousers",
      edit: (id = ":id") => `/app/bouser/edit/${id}`,
      add: () => "/app/bouser/add",
    },
    templates: {
      table: () => "/app/templates",
      edit: (id = ":id") => `/app/templates/edit/${id}`,
      add: () => "/app/templates/add",
    },
    recipeExtrackTasks: {
      table: () => "/app/recipe-extract-tasks",
    },
  },
};
