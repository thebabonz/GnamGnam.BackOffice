import { Stack, Typography } from "@mui/material";
import api from "api";
import { getErrorMessage } from "api/errorUtils";
import Form from "components/common/form/Form";
import LoadingWrapper from "components/common/LoadingWrapper";
import { useTranslate } from "locales";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToastStore } from "store/toastStore";
import { AppUser } from "types/user";
import urlUtils from "utilities/urlUtils";
import { ObjectSchema, object, string } from "yup";
import AppUserFormContent from "./AppUserFormContent";

export const FAKE_NEW_ID = "new";

type PropsType = {
  id?: string;
};

export default function AppUserForm({ id }: PropsType) {
  const { t } = useTranslate();
  const { error: toastError } = useToastStore();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const getInitFormData = () => {
    return {
      id: "",
      name: "",
      surname: "",
      email: "",
      companyId: undefined,
      company: undefined,
      flowsPermission: "",
      flowsEnableMap: undefined,
      activeLicense: undefined,
      licenseStatus: "",
      role: "",
      canCreateEntity: false,
    };
  };

  const [formData, setFormData] = useState<AppUser>(getInitFormData());

  const isNew = useMemo(() => id == null, [id]);

  useEffect(() => {
    if (isNew) {
      setFormData(getInitFormData());
    } else {
      setLoading(true);
      api.appUser.getSingle(id!).then((res) => {
        setFormData({
          id: res.id,
          name: res.name,
          surname: res.surname,
          email: res.email,
        });
        setLoading(false);
      });
    }
  }, [id]);

  const onSubmit = async (values: AppUser) => {
    const convFlowsEnableMap: any = {};
    try {
      let usrBody = { ...values };

      const prom = isNew
        ? api.appUser.add(usrBody)
        : api.appUser.edit(id!, usrBody);
      return prom
        .then(() => {
          navigate(urlUtils.app.appUsers.table());
        })
        .catch((error) => {
          toastError(getErrorMessage(error));
        });
    } catch (error) {
      console.error("Errore durante il salvataggio dell'utente", error);
    }
  };

  const renderHead = (
    <Stack spacing={2} sx={{ mb: 5 }}>
      <Typography variant="h4">{isNew ? t("Nuovo") : t("Modifica")}</Typography>
    </Stack>
  );

  return (
    <LoadingWrapper loading={loading}>
      {renderHead}
      <Form<AppUser>
        initialValues={formData}
        onSubmit={onSubmit}
        validationSchema={() => validationSchema(t)}
      >
        {(helpers) => {
          return <AppUserFormContent helpers={helpers} />;
        }}
      </Form>
    </LoadingWrapper>
  );
}

const validationSchema: (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) => ObjectSchema<AppUser> = (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) => {
  return object().shape({
    name: string().required(t("Nome richiesto")),
    surname: string().required(t("Cognome richiesto")),
    email: string()
      .email("Email in formato non corretto")
      .required(t("Email richiesta")),
  }) as ObjectSchema<AppUser>;
};
