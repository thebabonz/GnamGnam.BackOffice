import type { IChatParticipant } from 'src/types/chat';

import { LangDictionaryEnum, useTranslate } from 'src/locales';
import { Box, Avatar, Typography, SearchNotFound, ListItemButton } from 'src/design';
import { T } from 'node_modules/react-router/dist/development/index-react-server-client-2EDmGlsZ.mjs';

// ----------------------------------------------------------------------

type Props = {
  query: string;
  results: IChatParticipant[];
  onClickResult: (contact: IChatParticipant) => void;
};

export function ChatNavSearchResults({ query, results, onClickResult }: Props) {
  const { t, format } = useTranslate();
  const totalResults = results.length;

  const notFound = !totalResults && !!query;

  const renderNotFound = () => (
    <SearchNotFound
      query={query}
      sx={{
        p: 3,
        mx: 'auto',
        width: `calc(100% - 40px)`,
        bgcolor: 'background.neutral',
      }}
    />
  );

  const renderResults = () => (
    <nav>
      <Box component="ul" sx={{ '& li': { display: 'flex' } }}>
        {results.map((result) => (
          <li key={result.id}>
            <ListItemButton
              onClick={() => onClickResult(result)}
              sx={{
                gap: 2,
                py: 1.5,
                px: 2.5,
                typography: 'subtitle2',
              }}
            >
              <Avatar alt={result.name} src={result.avatarUrl} />
              {result.name}
            </ListItemButton>
          </li>
        ))}
      </Box>
    </nav>
  );

  return (
    <>
      <Typography variant="h6" sx={{ px: 2.5, mb: 2 }}>
        {t(LangDictionaryEnum.CHAT_CONTACTS_RESULT_LABEL)} ({totalResults})
      </Typography>

      {notFound ? renderNotFound() : renderResults()}
    </>
  );
}
