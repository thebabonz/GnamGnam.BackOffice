import { allRoutes } from 'routes';
import { useBreadcrumb } from '../../hooks/useBreadcrumb';
import { useMemo } from 'react';
import { useTranslate } from 'locales';
import { Box, Breadcrumbs, Stack, SxProps, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
// import { useNavigate } from 'react-router'

export type CrumbsType = {
  label: string;
  path: string;
  clickable?: boolean;
  bg2?: boolean;
};
export interface BreadcrumbElemPropsType {
  label: string;
  description?: string;
  clickable?: boolean;
  bg2?: boolean;
  onClick?: () => void;
}
export interface BreadcrumbNavigationPropsType {
  manageCrums?: (crums: CrumbsType[]) => BreadcrumbElemPropsType[];
}

const BreadcrumbElem = ({
  label,
  description,
  clickable = false,
  bg2 = false,
  onClick,
}: BreadcrumbElemPropsType) => {
  const styles: SxProps = {
    typography: 'body2',
    alignItems: 'center',
    display: 'inline-flex',
    cursor: 'default',
    pointerEvents: 'none',
    color: 'text.disabled',
    ...(clickable && {
      color: 'text.primary',
      cursor: 'pointer',
      pointerEvents: null,
      '&:hover': {
        textDecoration: 'underline',
      },
    }),
  };

  const renderContent = (
    <>
      {/* {link.icon && (
        <Box
          component="span"
          sx={{
            mr: 1,
            display: 'inherit',
            '& svg': { width: 20, height: 20 },
          }}
        >
          {link.icon}
        </Box>
      )} */}

      {label}
    </>
  );

  // if (link.href) {
  //   return (
  //     <Link component={RouterLink} href={link.href} sx={styles}>
  //       {renderContent}
  //     </Link>
  //   );
  // }

  return (
    <Box sx={styles} onClick={clickable ? onClick : undefined}>
      {' '}
      {renderContent}{' '}
    </Box>
  );

  return (
    <div
      style={{
        fontWeight: clickable ? 'bold' : undefined,
        cursor: clickable ? 'pointer' : undefined,
      }}
      onClick={clickable ? onClick : undefined}>
      {label}
    </div>
  );
};

function Separator() {
  return (
    <Box
      component='span'
      sx={{
        width: 4,
        height: 4,
        borderRadius: '50%',
        bgcolor: 'text.disabled',
      }}
    />
  );
}

export default ({ manageCrums }: BreadcrumbNavigationPropsType) => {
  const navigate = useNavigate();

  const { t } = useTranslate();

  const extraCrumbs = useBreadcrumb({ routes: allRoutes });

  const crums = useMemo(() => {
    const mappedCrumbs = extraCrumbs.map((c) => ({
      // key: c.label,
      label: t(c.label),
      clickable: c.path != null && c.path != '',
      path: c.path,
      onClick: () => {
        navigate(c.path);
      },
    }));
    if (manageCrums != null) {
      return manageCrums(mappedCrumbs);
    }
    return mappedCrumbs;
    // return extraCrumbs.map((c) => ({
    //   key: c.label,
    //   label: c.label,
    //   bg2: true,
    //   clickable: true,
    //   onClick: () => {
    //     navigate(c.path);
    //   },
    // }));
  }, [extraCrumbs]);

  return (
    <Breadcrumbs separator={<Separator />}>
      {crums.map((c, index) => (
        <BreadcrumbElem
          key={c.label}
          {...c}
          clickable={index < crums.length - 1 ? c.clickable : false}
        />
      ))}
    </Breadcrumbs>
  );
};
