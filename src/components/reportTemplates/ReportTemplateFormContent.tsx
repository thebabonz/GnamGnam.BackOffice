import { LoadingButton } from "@mui/lab";
import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  Grid,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";
import Select from "components/common/form/Select";
import { useTranslate } from "locales";
import { useAuthStore } from "store/authStore";

import { RenderHelpersPropsType } from "components/common/form/Form";
import { useMemo, useState } from "react";
import { TEMPLATE_TYPE_OPTIONS_ARRAY, TemplateType } from "types/template";

export const FAKE_NEW_ID = "new";

type PropsType = {
  id?: string;
  helpers: RenderHelpersPropsType<TemplateType>;
};

export default function ReportTemplateFormContent({ id, helpers }: PropsType) {
  const { t } = useTranslate();
  const { user } = useAuthStore();

  const [selectedFileName, setSelectedFileName] = useState<string>("");
  const isNew = useMemo(() => id == null, [id]);

  // Function to convert file to base64
  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        if (typeof reader.result === "string") {
          // Remove the data:application/...;base64, prefix
          const base64String = reader.result.split(",")[1];
          resolve(base64String);
        }
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        // const isExcel =
        //   file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
        //   file.type === 'application/vnd.ms-excel';

        const isHtml = file.type === "text/html";

        if (!isHtml) {
          alert(t("Tipo file non valido"));
          event.target.value = "";
          return;
        }

        const base64Content = await convertFileToBase64(file);
        setSelectedFileName(file.name);

        // Update form values
        helpers.setFieldValue("file", {
          name: file.name,
          content: base64Content,
        });
      } catch (error) {
        console.error("Error processing file:", error);
        alert(t("Errore"));
      }
    }
  };

  const handleDownload = () => {
    if (helpers.values?.file?.content && helpers.values?.file?.name) {
      // Create blob from base64
      const byteCharacters = atob(helpers.values.file.content);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });

      // Create download link and trigger click
      const link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = helpers.values.file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <Stack spacing={2.5}>
      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={6}>
          <Select
            name="type"
            label={t("Tipo")}
            value={helpers.values?.type ?? undefined}
          >
            {TEMPLATE_TYPE_OPTIONS_ARRAY.map((option) => (
              <MenuItem key={option.key} value={option.key}>
                {t(option.value)}
              </MenuItem>
            ))}
          </Select>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={6}>
          <Box position="relative">
            <FormControl error={Boolean(helpers.errors.file)} fullWidth>
              <Button
                variant="outlined"
                component="label"
                fullWidth
                sx={{ mb: 2 }}
              >
                {t("Carica template")}
                <input
                  type="file"
                  accept=".html"
                  onChange={handleFileChange}
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    bottom: 0,
                    left: 0,
                    opacity: 0,
                    width: "100%",
                    cursor: "pointer",
                  }}
                />
              </Button>
              {helpers.errors.file && (
                <FormHelperText error>{t("Campo richiesto")}</FormHelperText>
              )}
            </FormControl>
            {selectedFileName && (
              <Typography variant="body2" sx={{ ml: 1 }}>
                {t("File selezionato")}: {selectedFileName}
              </Typography>
            )}
            {/* {(helpers.errors.file || helpers.errors.file?.content) && (
              <Typography color='error' variant='caption' sx={{ ml: 1 }}>
                {typeof helpers.errors.file === 'string'
                  ? t(LangDictionaryEnum.ERROR_FORM_FILE_REQUIRED)
                  : t(LangDictionaryEnum.ERROR_FORM_FILE_CONTENT_REQUIRED)}
              </Typography>
            )} */}
            {!isNew && helpers.values?.file?.content && (
              <Button
                variant="text"
                onClick={handleDownload}
                sx={{ mt: 1, mb: 1 }}
                fullWidth
              >
                Download
              </Button>
            )}
          </Box>
        </Grid>
      </Grid>

      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={6}>
          <LoadingButton
            fullWidth
            color="inherit"
            size="large"
            type="submit"
            variant="contained"
            onClick={helpers.handleSubmit}
            loading={helpers.submitting}
          >
            {t("Salva")}
          </LoadingButton>
        </Grid>
      </Grid>
    </Stack>
  );
}
