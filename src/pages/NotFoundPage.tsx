import { m } from 'framer-motion';

import RouterLink from 'src/routes/RouterLink';

import urlUtils from 'src/utilities/urlUtils';
import { Stack, Button, Typography } from 'src/design';
import { useTranslate, LangDictionaryEnum } from 'src/locales';
import { varBounce, MotionContainer } from 'src/design/components/animate';

export default () => {
  const { t } = useTranslate();
  return (
    <MotionContainer>
      <Stack alignItems='center'>
        <m.div variants={varBounce('in')}>
          <Typography variant='h3' sx={{ mb: 2 }}>
            {t(LangDictionaryEnum.NOT_FOUND_TITLE)}
          </Typography>
        </m.div>

        <m.div variants={varBounce('in')}>
          <Typography sx={{ color: 'text.secondary' }}>
            {t(LangDictionaryEnum.NOT_FOUND_SUBTITLE)}
          </Typography>
        </m.div>

        {/* <m.div variants={varBounce().in}>
        <PageNotFoundIllustration
          sx={{
            height: 260,
            my: { xs: 5, sm: 10 },
          }}
        />
      </m.div> */}

        <Button
          component={RouterLink}
          href={urlUtils.landing()}
          size='large'
          variant='contained'
          sx={{
            mt: { xs: 5, sm: 10 },
          }}>
          Go to Home
        </Button>
      </Stack>
    </MotionContainer>
  );
};
