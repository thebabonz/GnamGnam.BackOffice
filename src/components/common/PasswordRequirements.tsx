import { Stack, Typography } from '@mui/material';
import { useState, useEffect } from 'react';
import { LangDictionaryEnum, useTranslate } from 'locales';
import { Theme } from '@mui/material/styles';
import LineListElem from './LineListElem';

interface PwdReqListElemPropsType {
  label: string;
  isValid: boolean;
}
const PwdRequirementLineElem = ({ label, isValid }: PwdReqListElemPropsType) => {
  return (
    <LineListElem
      icon={isValid ? 'material-symbols:check' : 'radix-icons:cross-2'}
      iconWidth={15}
      iconColor={(theme: Theme) =>
        isValid ? theme.palette.success.main : theme.palette.error.main
      }>
      <Typography variant='caption'>{label}</Typography>
    </LineListElem>
  );
};

interface PropsType {
  password: string;
}

const PASSWORD_VALIDATION_REGEX_NUMBER = /(?=.*\d)/;

const PASSWORD_VALIDATION_REGEX_CAPITAL_LETTER = /^(?=.*[A-Z]).{1,}$/;

const PASSWORD_VALIDATION_REGEX_SPECIAL_CHARS = /^(?=.*[!@#$%^&*()_+{}[\]:;<>,.?~\\-]).{1,}$/;

export default function PasswordRequirements({ password }: PropsType) {
  const { t } = useTranslate();
  const [lengthValid, setLengthValid] = useState<boolean>(false);
  const [numberValid, setNumberValid] = useState<boolean>(false);
  const [capitalLetterValid, setCapitalLetterValid] = useState<boolean>(false);
  const [specialCharacterValid, setSpecialCharacterValid] = useState<boolean>(false);

  useEffect(() => {
    setLengthValid(password?.length >= 8);
    setNumberValid(PASSWORD_VALIDATION_REGEX_NUMBER.test(password));
    setCapitalLetterValid(PASSWORD_VALIDATION_REGEX_CAPITAL_LETTER.test(password));
    setSpecialCharacterValid(PASSWORD_VALIDATION_REGEX_SPECIAL_CHARS.test(password));
  }, [password]);

  return (
    // TODO TRADUZIONI
    <Stack spacing={1}>
      <PwdRequirementLineElem
        isValid={lengthValid}
        label={'La password deve essere composta da almeno 8 caratteri'}
      />
      <PwdRequirementLineElem
        isValid={numberValid}
        label={'La password deve contenere almeno un numero'}
      />
      <PwdRequirementLineElem
        isValid={capitalLetterValid}
        label={'La password deve contenere almeno una lettera maiuscola'}
      />
      <PwdRequirementLineElem
        isValid={specialCharacterValid}
        label={'La password deve contenere almeno un carattere speciale'}
      />
    </Stack>
  );
}
