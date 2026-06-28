import type { LoggedUserType } from 'src/types/user';

import { jwtDecode } from 'jwt-decode';

import { BoUserRoleEnum, BO_USER_ROLES_NUM } from 'src/types/boUsers';

const CLAIM_ID = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier';
const CLAIM_NAME = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name';
const CLAIM_SURNAME = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname';
const CLAIM_EMAIL = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress';
const CLAIM_IS_TEMPORARY_PSW = 'is_temporary_password';
const CLAIM_COMPANY_ID = 'company_id';
const CLAIM_ROLE = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

type UserClaimsType = {
  [CLAIM_ID]: string;
  [CLAIM_NAME]: string;
  [CLAIM_SURNAME]: string;
  [CLAIM_EMAIL]: string;
  [CLAIM_IS_TEMPORARY_PSW]: string;
  [CLAIM_ROLE]: string;
  [CLAIM_COMPANY_ID]: string;
};

export const getUserFromToken = (tkn: string): LoggedUserType => {
  const decoded = jwtDecode<UserClaimsType>(tkn);

  return {
    id: decoded[CLAIM_ID],
    name: decoded[CLAIM_NAME],
    surname: decoded[CLAIM_SURNAME],
    fullName: [decoded[CLAIM_NAME], decoded[CLAIM_SURNAME]].filter((o) => o != null && o != '').join(' '),
    email: decoded[CLAIM_EMAIL],
    hasTemporaryPsw: decoded[CLAIM_IS_TEMPORARY_PSW] !== '0',
    companyId: decoded[CLAIM_COMPANY_ID],
    role: decoded[CLAIM_ROLE] as BoUserRoleEnum,
  };
};

export const checkPermissionRelatioship = (from: BoUserRoleEnum | null | undefined, to: BoUserRoleEnum | null | undefined) =>
  BO_USER_ROLES_NUM[from ?? BoUserRoleEnum.USER] > BO_USER_ROLES_NUM[to ?? BoUserRoleEnum.USER];
