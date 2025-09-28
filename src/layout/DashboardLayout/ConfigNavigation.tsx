import Icon from "components/common/Icon";
import { useMemo } from "react";

/* import { paths } from 'src/routes/paths'; */
import urlUtils from "utilities/urlUtils";

// ----------------------------------------------------------------------

const MenuIcon = (name: string) => (
  // <SvgColor src={`/assets/icons/navbar/${name}.svg`} sx={{ width: 1, height: 1 }}
  // OR
  <Icon icon={`fluent:${name}-24-filled`} />
  // https://icon-sets.iconify.design/solar/
  // https://www.streamlinehq.com/icons
);

const ICONS = {
  job: MenuIcon("job"),
  blog: MenuIcon("blog"),
  chat: MenuIcon("chat"),
  mail: MenuIcon("mail"),
  user: MenuIcon("user"),
  file: MenuIcon("file"),
  lock: MenuIcon("lock"),
  tour: MenuIcon("tour"),
  order: MenuIcon("order"),
  label: MenuIcon("label"),
  blank: MenuIcon("blank"),
  kanban: MenuIcon("kanban"),
  folder: MenuIcon("folder"),
  banking: MenuIcon("banking"),
  booking: MenuIcon("booking"),
  invoice: MenuIcon("invoice"),
  product: MenuIcon("product"),
  calendar: MenuIcon("calendar"),
  disabled: MenuIcon("disabled"),
  external: MenuIcon("external"),
  menuItem: MenuIcon("menu_item"),
  ecommerce: MenuIcon("ecommerce"),
  analytics: MenuIcon("analytics"),
  dashboard: MenuIcon("dashboard"),
};

// ----------------------------------------------------------------------

export function useNavData() {
  const data = useMemo(
    () => [
      {
        subheader: "App",
        items: [
          { title: "Utenti", path: urlUtils.app.appUsers.table() },
          {
            title: "Estrazioni ricette",
            path: urlUtils.app.recipeExtrackTasks.table(),
          },
          {
            title: "Template",
            path: urlUtils.app.templates.table(),
          },
        ],
      },
      {
        subheader: "BackOffice",
        items: [{ title: "Utenti", path: urlUtils.app.boUsers.table() }],
      },
    ],
    []
  );

  return data;
}
