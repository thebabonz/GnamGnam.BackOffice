import type { BoxProps } from '@mui/material/Box';
import type { Theme, SxProps } from '@mui/material/styles';
import type { TypographyProps } from '@mui/material/Typography';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { LangDictionaryEnum, useTranslate } from 'src/locales';

// ----------------------------------------------------------------------

type SearchNotFoundProps = BoxProps & {
  query?: string;
  sx?: SxProps<Theme>;
  slotProps?: {
    title?: TypographyProps;
    description?: TypographyProps;
  };
};

export function SearchNotFound({ query, sx, slotProps, ...other }: SearchNotFoundProps) {
  const { t } = useTranslate();

  if (!query) {
    return (
      <Typography variant="body2" {...slotProps?.description}>
        {t(LangDictionaryEnum.CHAT_ENTER_KEYWORDS_LABEL)}
      </Typography>
    );
  }

  return (
    <Box
      sx={[
        {
          gap: 1,
          display: 'flex',
          borderRadius: 1.5,
          textAlign: 'center',
          flexDirection: 'column',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...other}
    >
      <Typography
        variant="h6"
        {...slotProps?.title}
        sx={[{ color: 'text.primary' }, ...(Array.isArray(slotProps?.title?.sx) ? slotProps.title.sx : [slotProps?.title?.sx])]}
      >
        {t(LangDictionaryEnum.CHAT_NOT_FOUND_TITLE)}
      </Typography>

      <Typography variant="body2" {...slotProps?.description}>
        {t(LangDictionaryEnum.CHAT_NO_RESULTS_FOR_LABEL)} &nbsp;
        <strong>{`"${query}"`}</strong>
        .
        <br /> {t(LangDictionaryEnum.CHAT_NO_RESULTS_FOR_SUGGESTION_LABEL)}
      </Typography>
    </Box>
  );
}
