import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { alpha, useTheme } from '@mui/material/styles';
import AppLogo from 'components/AppLogo';

import { useResponsive } from 'hooks/use-responsive';
import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import { bgGradient } from 'theme/css';
import { UnauthPageContextType } from 'types/pages';

// ----------------------------------------------------------------------

type Props = {
  image?: string;
};

export default function UnauthLayout({ image }: Props) {
  const theme = useTheme();

  const mdUp = useResponsive('up', 'md');

  const [rightContent, setRightContent] = useState(false);
  const [landingText, setLandingText] = useState<string>();

  const renderLogo = (
    <AppLogo
      sx={{
        zIndex: 9,
        position: 'absolute',
        m: { xs: 2, md: 5 },
      }}
    />
  );

  const renderContent = (
    <Stack
      sx={
        rightContent
          ? {
              width: 1,
              mx: 'auto',
              maxWidth: 480,
              px: { xs: 2, md: 8 },
              pt: { xs: 15, md: 20 },
              pb: { xs: 15, md: 0 },
            }
          : {
              width: 1,
              mx: 'auto',
              maxWidth: 480,
              px: { xs: 2, md: 8 },
            }
      }
      spacing={3}
      alignItems='center'
      direction={rightContent ? undefined : 'row'}>
      <Stack
        sx={
          rightContent
            ? {
                width: '100%',
              }
            : {}
        }
        spacing={3}
        alignItems={rightContent ? undefined : 'center'}>
        <Outlet
          context={
            {
              init: ({ contentOnRight, landingText }) => {
                setRightContent(contentOnRight ?? false);
                setLandingText(landingText);
              },
            } as UnauthPageContextType
          }
        />
      </Stack>
    </Stack>
  );

  const renderSection = (
    <Stack
      flexGrow={1}
      spacing={10}
      alignItems='center'
      justifyContent='center'
      sx={{
        ...bgGradient({
          color: alpha(
            theme.palette.background.default,
            theme.palette.mode === 'light' ? 0.88 : 0.94,
          ),
          imgUrl: '/assets/images/background/bg1.jpg',
        }),
      }}>
      {landingText != null && landingText !== '' && (
        <Typography variant='h3' sx={{ maxWidth: 480, textAlign: 'center' }}>
          {landingText}
        </Typography>
      )}

      <Box
        component='img'
        alt='auth'
        src={image || '/assets/images/illustration_dashboard.png'}
        sx={{
          maxWidth: {
            xs: 480,
            lg: 560,
            xl: 720,
          },
        }}
      />
    </Stack>
  );

  return (
    <Stack
      component='main'
      direction='row'
      sx={{
        minHeight: '100vh',
      }}>
      {renderLogo}

      {mdUp && rightContent && renderSection}

      {renderContent}
    </Stack>
  );
}
