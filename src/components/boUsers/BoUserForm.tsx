import { Stack, Typography } from "@mui/material";
import api from "api";
import { getErrorMessage } from "api/errorUtils";
import Form from "components/common/form/Form";
import LoadingWrapper from "components/common/LoadingWrapper";
import { useTranslate } from "locales";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToastStore } from "store/toastStore";
import { BoUserCmp } from "types/user";
import urlUtils from "utilities/urlUtils";
import { ObjectSchema, object, string } from "yup";
import BoUserFormContent from "./BoUserFormContent";

export const FAKE_NEW_ID = "new";

type PropsType = {
  id?: string;
};

export default function BoUserForm({ id }: PropsType) {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { t } = useTranslate();
  const { error: toastError } = useToastStore();

  const getInitFormData = () => {
    return {
      id: "",
      email: "",
      role: null,
    } as BoUserCmp;
  };

  const [formData, setFormData] = useState<BoUserCmp>(getInitFormData());

  const isNew = useMemo(() => id == null, [id]);

  useEffect(() => {
    if (isNew) {
      setFormData(getInitFormData());
    } else {
      setLoading(true);
      api.boUser.getSingle(id!).then((res) => {
        setFormData({
          id: res.id,
          // name: res.name,
          // surname: res.surname,
          email: res.email,
          role: res.role,
        });
        setLoading(false);
      });
    }
  }, [id]);

  const onSubmit = async (values: BoUserCmp) => {
    try {
      const prom = isNew
        ? api.boUser.add(values)
        : api.boUser.edit(id!, values);
      return prom
        .then(() => {
          navigate(urlUtils.app.boUsers.table());
        })
        .catch((error) => {
          toastError(getErrorMessage(error));
        });
    } catch (error) {
      console.error("Errore durante il salvataggio dell'utente BO", error);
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
      <Form<BoUserCmp>
        initialValues={formData}
        onSubmit={onSubmit}
        validationSchema={() => validationSchema(t)}
      >
        {(helpers) => {
          return <BoUserFormContent id={id} helpers={helpers} />;
        }}
      </Form>
    </LoadingWrapper>
  );
}

const validationSchema: (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) => ObjectSchema<BoUserCmp> = (
  t: (s: string, placeholders?: Record<string, string | number>) => string
) => {
  return object().shape({
    // name: string().required(t("Nome richiesto")),
    // surname: string().required(t("Cognome richiesto")),
    email: string().email().required(t("Email richiesta")),
    role: string().required(t("Ruolo richiesto")),
  }) as ObjectSchema<BoUserCmp>;
};
