import { Typography } from "@mui/material";
import { useField, useFormikContext } from "formik";
import { LangDictionaryEnum, useTranslate } from "locales";
import { useCallback, useMemo } from "react";
import { FileRefType } from "types/common";
import { UploadPropsType } from "types/components";
import {
  b64toBlob,
  blobToB64,
  splitB64ToMetaAndData,
} from "utilities/imageUtils";
import { UploadAvatar } from "../upload";

type PropsType = UploadPropsType & {
  name: string;
  maxFileSize?: number;
  allowedExtensions?: string[];
};

export default function UploadInput({
  name,
  maxFileSize = 3145728,
  allowedExtensions,
}: PropsType) {
  const { t, format } = useTranslate();

  const [field, meta, helpers] = useField<FileRefType | undefined>(name);
  const { errors } = useFormikContext<any>();

  // const [fileUrl, setFileUrl] = useState<File | string | null>(null);

  const extListString = useMemo(
    () => allowedExtensions?.map((ext: string) => `*${ext}`).join(", "),
    [allowedExtensions]
  );

  const fileUrl = useMemo(() => {
    if (field.value == null) {
      return undefined;
    }

    const [meta, data] = splitB64ToMetaAndData(field.value.content ?? "");
    const fileBlob = b64toBlob(data);
    const file = new File([fileBlob], field.value.id ?? "");

    return Object.assign(file, {
      preview: URL.createObjectURL(fileBlob),
    });
  }, [field.value]);

  const handleDropFile = useCallback((acceptedFiles: File[]) => {
    const newFile = acceptedFiles[0];
    if (newFile) {
      blobToB64(newFile).then((res) => {
        helpers.setValue({
          // name: newFile.name,
          content: res,
          preview: undefined,
          id: undefined,
        });
      });
    }
  }, []);

  return (
    <UploadAvatar
      file={fileUrl}
      onDrop={handleDropFile}
      validator={(fileData) => {
        if (allowedExtensions != null && extListString != null) {
          if (
            !allowedExtensions.some((ext: string) =>
              fileData.name.toLowerCase().endsWith(ext.toLowerCase())
            )
          ) {
            return {
              code: "file-ext-invalid",
              message: t(LangDictionaryEnum.UPLOAD_ERROR_INVALID_EXTENSION, {
                ext: extListString,
              }),
            };
          }
        }
        if (fileData.size > maxFileSize) {
          return {
            code: "file-too-large",
            message: t(LangDictionaryEnum.UPLOAD_ERROR_TOO_LARGE, {
              maxSize: format.fDataSize(maxFileSize),
            }),
          };
        }
        return null;
      }}
      helperText={
        <Typography
          variant="caption"
          sx={{
            mt: 3,
            mx: "auto",
            display: "block",
            textAlign: "center",
            color: "text.disabled",
          }}
        >
          {extListString && (
            <>
              {t(LangDictionaryEnum.UPLOAD_LABEL_EXTENSION, {
                ext: extListString,
              })}
              <br />
            </>
          )}{" "}
          {t(LangDictionaryEnum.UPLOAD_LABEL_MAX_SIZE, {
            maxSize: format.fDataSize(maxFileSize),
          })}
        </Typography>
      }
    />
  );
}
