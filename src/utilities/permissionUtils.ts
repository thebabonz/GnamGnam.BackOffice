import type { LoggedUserType } from 'src/types/user';
import type { BoUserCmpType } from 'src/types/boUsers';
import type { AppUserType, AppUserCmpType } from 'src/types/appUsers';

export const permissions = {
  appUsers: {
    menu: (u: LoggedUserType | null) => true,
    create: (u: LoggedUserType | null) => true,
    edit: (u: LoggedUserType | null, entity: AppUserCmpType | AppUserType) => true,
    delete: (u: LoggedUserType | null, entity: AppUserCmpType | AppUserType) => true,
  },
  boUsers: {
    menu: (u: LoggedUserType | null) => true,
    create: (u: LoggedUserType | null) => true,
    edit: (u: LoggedUserType | null, entity: BoUserCmpType) => true,
    delete: (u: LoggedUserType | null, entity: BoUserCmpType) => true,
  },
};
