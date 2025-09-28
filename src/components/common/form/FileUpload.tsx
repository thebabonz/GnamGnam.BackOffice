/* eslint-disable no-undef */
import { useCallback, useState } from 'react';
import { useFormikContext } from 'formik';
import { Accept, useDropzone } from 'react-dropzone';
import { ClearIcon, DashCircleIcon, UploadIcon } from '../icons';
import { Button, FormGroup, Stack, Typography, useTheme } from '@mui/material';
import Input from './Input';
import { byteToMB } from 'utilities/funcUtils';
import FormErrorMessage from './FormErrorMessage';

export const SUPPORTED_FORMATS = [
  'image/jpg',
  'image/jpeg',
  'image/gif',
  'image/png',
  'application/pdf',
];
export const SUPPORTED_FORMATS_extensions = '.jpeg, .jpg, .gif, .png, .pdf';

export const filetypeIsAllowed = (type: string) => SUPPORTED_FORMATS.some((x) => x === type);

export interface Props {
  name: string;
  fileType?: Accept;
  title: string;
  className?: string;
  disabled?: boolean;
}

export default ({ name, fileType, title, className, disabled }: Props) => {
  const theme = useTheme();
  /* const { companyConfig } = useAppStore();
  const formik = useFormikContext<any>();

  const InputRef = useRef<HTMLInputElement | null>(null) as MutableRefObject<HTMLInputElement>;

  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
    });

  function base64ToByteArray(base64String: string) {
    try {
      var sliceSize = 1024;
      var byteCharacters = atob(base64String.split('base64,')[1]);
      var bytesLength = byteCharacters.length;
      var slicesCount = Math.ceil(bytesLength / sliceSize);
      var byteArrays = new Array(slicesCount);

      for (var sliceIndex = 0; sliceIndex < slicesCount; ++sliceIndex) {
        var begin = sliceIndex * sliceSize;
        var end = Math.min(begin + sliceSize, bytesLength);

        var bytes = new Array(end - begin);
        for (var offset = begin, i = 0; offset < end; ++i, ++offset) {
          bytes[i] = byteCharacters[offset].charCodeAt(0);
        }
        byteArrays[sliceIndex] = new Uint8Array(bytes);
      }
      return byteArrays;
    } catch (e) {
      console.log("Couldn't convert to byte array: " + e);
      return undefined;
    }
  }

  const selectFile = (files: FileList) => {};

  const onSelectFile = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!e.target.files) {
        return;
      }

      const file = e.target.files[0];

      if (file?.size === 0) {
        return;
      }

      resetFieldTouched();
      setAllFieldTouched();

      const base64File = await toBase64(e.target.files[0]);
      const byteArrayFile = base64ToByteArray(base64File);

      formik.setFieldTouched(`${name}.file`, undefined);
      formik.setFieldError(`${name}.file`, '');

      // formik.setFieldValue(`${name}.base64`, base64File);
      formik.setFieldValue(`${name}.base64`, base64File.split('base64,')[1]);
      formik.setFieldValue(`${name}.byteArray`, byteArrayFile);
      formik.setFieldValue(`${name}.file`, e.target.files[0]);
      formik.setFieldValue(`${name}.url`, URL.createObjectURL(file));

      const sizeTooBig = e.target.files[0].size >= companyConfig.maxDimensionFile;

      if (sizeTooBig) {
        return;
      }
    },
    [formik, companyConfig.maxDimensionFile],
  );
  // const onDrop = useCallback((acceptedFiles) => {
  //   // Do something with the files
  // }, []);
  // const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  const deleteFile = (ref: MutableRefObject<HTMLInputElement | null>) => {
    resetFieldValues();
    resetFieldTouched();
    resetFieldError();

    if (ref != undefined) {
      ref!.current!.value = null!;
    }
  };

  const resetFieldValues = () => {
    formik.setFieldValue(`${name}`, {
      file: new File([], ''),
      url: '',
      base64: '',
    });
  };

  const resetFieldTouched = () => {
    formik.setFieldTouched(`${name}`, undefined);
    formik.setFieldTouched(`${name}.file`, undefined);
    formik.setFieldTouched(`${name}.url`, undefined);
    formik.setFieldTouched(`${name}.base64`, undefined);
    formik.setFieldTouched(`${name}.byteArray`, undefined);
  };

  const resetFieldError = () => {
    formik.setFieldError(`${name}`, undefined);
    formik.setFieldError(`${name}.file`, undefined);
    formik.setFieldError(`${name}.url`, undefined);
    formik.setFieldError(`${name}.base64`, undefined);
    formik.setFieldError(`${name}.byteArray`, undefined);
  };

  const setAllFieldTouched = () => {
    formik.setFieldTouched(`${name}`, true);
    formik.setFieldTouched(`${name}.file`, true);
    formik.setFieldTouched(`${name}.url`, true);
    formik.setFieldTouched(`${name}.base64`, true);
    formik.setFieldTouched(`${name}.byteArray`, undefined);
  };

  useEffect(() => {
    if (formik.values[name]?.file?.size) {
      resetFieldTouched();
      resetFieldError();
    }
  }, [formik.values[name]?.file?.size]);

  const preview = useMemo(() => {
    const file = formik.values[name]?.file;
    const fileType = formik.values[name]?.file?.type;
    const fileIsAllowed = filetypeIsAllowed(fileType);

    if (!file?.name || !fileType || !fileIsAllowed) {
      return (
        <Upload className='font-weight-bold cursor-pointer' color='var(--primary)' size={40} />
      );
    }

    if (fileIsAllowed) {
      if (fileType === 'application/pdf') {
        pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;
        return (
          <div className='pdf-container'>
            <Document className='w-100' file={formik.values[name]?.url}>
              <Page height={300} pageNumber={1} />
            </Document>
          </div>
        );
      }

      return <img src={formik.values[name]?.url} />;
    }
  }, [formik.values[name]?.file, formik.values[name]?.file?.type]);

  const showError = useMemo(() => {
    if (
      !!formik.errors &&
      !!formik.touched &&
      formik.touched !== undefined &&
      formik.values[name]?.file?.size
    ) {
      return <small className='ps-075 text-danger'>{formik.errors.file as string}</small>;
    }

    if (formik.errors?.base64 && formik.touched?.base64) {
      return <small className='ps-075 text-danger'>{formik.errors.base64 as string}</small>;
    }
  }, [
    formik.errors,
    formik.touched,
    formik.errors?.file,
    formik.values[name]?.file?.size,
    formik.values[name]?.base64,
  ]); */
  const formik = useFormikContext<any>();

  const toBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
    });

  const resetFieldValue = () => {
    formik.setFieldValue(`${name}`, undefined);
    formik.setFieldValue(`${name}.file`, undefined);
    formik.setFieldValue(`${name}.url`, undefined);
    formik.setFieldValue(`${name}.base64`, undefined);
    formik.setFieldValue(`${name}.byteArray`, undefined);
  };
  const resetFieldTouched = () => {
    formik.setFieldTouched(`${name}`, undefined);
    formik.setFieldTouched(`${name}.file`, undefined);
    formik.setFieldTouched(`${name}.url`, undefined);
    formik.setFieldTouched(`${name}.base64`, undefined);
    formik.setFieldTouched(`${name}.byteArray`, undefined);
  };

  const resetFieldError = () => {
    formik.setFieldError(`${name}`, undefined);
    formik.setFieldError(`${name}.file`, undefined);
    formik.setFieldError(`${name}.url`, undefined);
    formik.setFieldError(`${name}.base64`, undefined);
    formik.setFieldError(`${name}.byteArray`, undefined);
  };

  const setAllFieldTouched = () => {
    formik.setFieldTouched(`${name}`, true);
    formik.setFieldTouched(`${name}.file`, true);
    formik.setFieldTouched(`${name}.url`, true);
    formik.setFieldTouched(`${name}.base64`, true);
    formik.setFieldTouched(`${name}.byteArray`, undefined);
  };

  const [myFiles, setMyFiles] = useState<File[]>([]);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setMyFiles([...myFiles, ...acceptedFiles]);
      acceptedFiles.map((file: File) => {
        toBase64(file).then((b64) => {
          formik.setFieldValue(`${name}.base64`, b64.split('base64,')[1]);
          //formik.setFieldValue(`${name}.base64`, b64);
          // formik.setFieldValue(`${name}.byteArray`, byteArrayFile);
          formik.setFieldValue(`${name}.file`, file);
          formik.setFieldValue(`${name}.url`, URL.createObjectURL(file));
        });
      });
    },
    [myFiles],
  );

  const removeFile = (file: File) => {
    const newFiles = [...myFiles];
    newFiles.splice(newFiles.indexOf(file), 1);
    setMyFiles(newFiles);

    resetFieldValue();
  };

  const removeall = () => {
    setMyFiles([]);

    resetFieldValue();
  };

  // const onDrop = useCallback((acceptedFiles: File[]) => {
  //   acceptedFiles.forEach((file: File) => {
  //     const reader = new FileReader();
  //
  //     reader.onabort = () => console.log('file reading was aborted');
  //     reader.onerror = () => console.log('file reading has failed');
  //     reader.onload = () => {
  //       // Do whatever you want with the file contents
  //       const binaryStr = reader.result;
  //       console.log(binaryStr);
  //     };
  //     reader.readAsArrayBuffer(file);
  //   });
  // }, []);

  // const { getMaxDimensionFile } = useAuthStore();
  const getMaxDimensionFile = () => undefined;
  const { acceptedFiles, getRootProps, getInputProps, isFocused, isDragAccept, isDragReject } =
    useDropzone({
      maxSize: getMaxDimensionFile(),
      accept: fileType,
      onDrop,
    });

  // const removeAll = () => {
  //   console.log('removeAll...');
  //   acceptedFiles.length = 0;
  //   acceptedFiles.splice(0, acceptedFiles.length);
  //   inputRef.current.value = '';
  //   console.log(acceptedFiles);
  // };
  //
  // const onRemoveFile = (file: File) => {
  //   console.log('removeFile...');
  //   acceptedFiles.splice(acceptedFiles.indexOf(file), 1);
  //   console.log(acceptedFiles);
  // };

  // MEMO: Per ora gestisco solo l'upload di un singolo file.
  if (myFiles.length > 0) {
    return (
      <div>
        {myFiles.map((file, idx) => (
          <>
            {/* <li key={file.name}>
              {file.name} - {file.size} bytes
            </li> */}

            <FormGroup
              key={`${idx}-${file.name}`}
              className='table-search-input'
              style={{ position: 'relative' }}>
              <Stack direction='row' alignItems='center' spacing={2}>
                <div style={{ flexGrow: 1 }}>
                  <Input
                    id={`table-search-id`}
                    label={'File'}
                    name='table-search'
                    value={file.name}
                    className='input'
                    readOnly={true}
                  />
                </div>

                <Button color='error' onClick={() => removeFile(file)}>
                  <ClearIcon />
                </Button>
              </Stack>
            </FormGroup>
          </>
        ))}
      </div>
    );
  }

  let allTypes: string[] = [];
  if (fileType != null && Object.keys(fileType).length > 0) {
    Object.keys(fileType).forEach((ftKey) => (allTypes = [...allTypes, ...fileType[ftKey]]));
  }

  return (
    <div>
      <div
        {...getRootProps({
          className: `dropzone dropzone-area cursor-pointer ${isFocused ? 'focused' : ''} ${
            isDragAccept ? 'drag-accepted' : ''
          } ${isDragReject ? 'drag-rejected' : ''}`,
        })}
        style={{
          display: 'flex',
          height: '166px',
          width: '100%',
          border: `3px dotted ${theme.palette.primary.main}`,
          borderRadius: '14px',
          color: theme.palette.primary.main,
          ...(isDragAccept
            ? {
                backgroundColor: theme.palette.background.paper,
              }
            : {}),
          ...(isDragReject
            ? {
                borderColor: theme.palette.error.main,
                color: theme.palette.error.main,
                cursor: 'not-allowed',
              }
            : {}),
        }}>
        <input {...getInputProps()} />
        <div
          style={{
            display: 'flex',
            width: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
          }}>
          <div>
            {/* <label htmlFor='UIdentityDocumentFront' className=''> */}
            {isDragReject ? (
              <DashCircleIcon className='font-weight-bold' color='var(--bs-red)' width={40} />
            ) : (
              <UploadIcon
                className='font-weight-bold cursor-pointer'
                color='var(--primary)'
                width={40}
              />
            )}
            {/* </label>
          <input
            name='UIdentityDocumentFront'
            accept={fileType}
            className='d-none'
            id='UIdentityDocumentFront'
            type='file'
            value=''
          /> */}
            <div
              style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
              className={`${isDragReject ? 'invisible' : ''}`}>
              <Typography variant='h6' sx={{ marginTop: 2 }}>
                {title}
              </Typography>
            </div>
            {allTypes.length > 0 && (
              <small style={{ display: 'block', margin: 0, padding: 0 }} className='info-note'>
                {allTypes.join(', ')}
              </small>
            )}
            {getMaxDimensionFile() != undefined && (
              <small style={{ margin: 0, padding: 0 }} className=' info-note '>
                Max: {byteToMB(getMaxDimensionFile()!)} MB
              </small>
            )}
            <div></div>
          </div>
        </div>
      </div>

      {/* <InfoTooltip title={placeholder} name={name} /> */}
      {/* MEMO: l'InfoTooltip dev'essere l'ultimo elemento */}
      {<FormErrorMessage error={formik.errors[name]} />}
    </div>
  );
};
