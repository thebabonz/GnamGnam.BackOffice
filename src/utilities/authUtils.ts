import { jwtDecode } from 'jwt-decode';
import { UserType } from 'types/user';

const CLAIM_ID = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier';
const CLAIM_NAME = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name';
const CLAIM_SURNAME = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/surname';
const CLAIM_EMAIL = 'http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress';
const CLAIM_IS_TEMPORARY_PSW = 'is_temporary_password';
const CLAIM_ROLE = 'http://schemas.microsoft.com/ws/2008/06/identity/claims/role';

type UserClaimsType = {
  [CLAIM_ID]: string;
  [CLAIM_NAME]: string;
  [CLAIM_SURNAME]: string;
  [CLAIM_EMAIL]: string;
  [CLAIM_IS_TEMPORARY_PSW]: string;
  [CLAIM_ROLE]: string;
};

export const getUserFromToken = (tkn: string): UserType => {
  let decoded = jwtDecode<UserClaimsType>(tkn);

  return {
    id: decoded[CLAIM_ID],
    name: decoded[CLAIM_NAME],
    surname: decoded[CLAIM_SURNAME],
    email: decoded[CLAIM_EMAIL],
    hasTemporaryPsw: decoded[CLAIM_IS_TEMPORARY_PSW] !== '0',
    role: decoded[CLAIM_ROLE],
  };
};
