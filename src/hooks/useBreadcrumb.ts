import type { RouteType } from 'src/routes';
// import { CrumbsType } from '../components'
// import { RouteType } from '../types/routes'
// import { getWithRep } from '../utilities'
import type { CrumbsType } from 'src/components/page/BreadcrumbNavigation';

import { useMemo } from 'react';
import { matchPath, useLocation } from 'react-router-dom';

import { getWithRep } from 'src/utilities/funcUtils';

type PropsType = {
  routes: RouteType[];
};

const flatRoutes = (origin: RouteType[]): RouteType[] => {
  let tmp: RouteType[] = [...origin];

  origin.forEach((o) => {
    if (o.children != null && o.children.length > 0) {
      tmp = [...tmp, ...flatRoutes(o.children)];
    }
  });

  return tmp;
};

export function useBreadcrumb({ routes }: PropsType) {
  const location = useLocation();

  const c = useMemo(() => {
    const crumbs: CrumbsType[] = [];

    const r = flatRoutes(routes);

    r.forEach((definition, index) => {
      if (definition.name != null) {
        const match = matchPath({ path: definition.path, end: false }, location.pathname);

        if (match) {
          crumbs.push({
            label: getWithRep(definition.name(), match.params),
            path: match.pathname,
          });
        }
      }
    });
    return crumbs;
  }, [location.pathname, routes]);

  return c;
}
