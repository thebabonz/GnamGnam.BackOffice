
import type { Theme , CSSObject } from 'src/design';

import { Outlet } from 'react-router-dom';
import { mergeClasses } from 'minimal-shared/utils';

import settings from 'src/settings';
import {Box,Stack} from 'src/design';

import Logo from 'src/components/AppLogo';

import { MainSection, LayoutSection } from '../design/layout/core';

export default function UnauthLayout() {

  const layoutQuery = 'md';
  return (
    <Stack sx={{height: "100dvh"}}>
    <LayoutSection
      /** **************************************
       * @Header
       *************************************** */
      headerSection={null}
      /** **************************************
       * @Footer
       *************************************** */
      footerSection={null}
      /** **************************************
       * @Styles
       *************************************** */
      cssVars={{ '--layout-auth-content-width': '420px',
        //...cssVars
      }}
      sx={[
        (theme) => ({
          position: 'relative',
          '&::before': backgroundStyles(theme),
          flex: 1,
          height: "100%"
        }),
        // ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
    <MainSection
      // {...slotProps?.main}
      sx={[
        (theme) => ({
          height: "100%",
            justifyContent: 'center',
          alignItems: 'center',
          p: theme.spacing(3, 2, 10, 2),
          [theme.breakpoints.up(layoutQuery)]: {
            p: theme.spacing(10, 0, 10, 0),
          },
        }),
        // ...(Array.isArray(slotProps?.main?.sx) ? slotProps.main.sx : [slotProps?.main?.sx]),
      ]}
    >
      <Box
      className={mergeClasses([/* layoutClasses.content, className */])}
      sx={[
        (theme) => ({
          py: 5,
          px: 3,
          width: 1,
          zIndex: 2,
          borderRadius: 2,
          display: 'flex',
          flexDirection: 'column',
          maxWidth: 'var(--layout-auth-content-width)',
          bgcolor: theme.vars.palette.background.default,
        }),
        /* ...(Array.isArray(sx) ? sx : [sx]), */
      ]}
     /*  {...other} */
    >
      <Stack sx={{
        marginBottom: 4,
        alignItems: "center"
      }}>
      <Logo  />
      </Stack>
    <Outlet
          // context={
          //   {
          //     init: ({ contentOnRight, landingText }) => {
          //       setRightContent(contentOnRight ?? false);
          //       setLandingText(landingText);
          //     },
          //   } as UnauthPageContextType
          // }
        />
    </Box>
    </MainSection>
    </LayoutSection>
    </Stack>
  );
}


const backgroundStyles = (theme: Theme): CSSObject => ({
  ...theme.mixins.bgGradient({
    images: [`url(${settings.appBaseUrl}/assets/background/background-3-blur.webp)`],
  }),
  zIndex: 1,
  opacity: 0.24,
  width: '100%',
  height: '100%',
  content: "''",
  position: 'absolute',
  ...theme.applyStyles('dark', {
    opacity: 0.08,
  }),
});