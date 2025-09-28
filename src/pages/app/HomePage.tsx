import { Container, Stack } from "@mui/material";
import api from "api";
import MigrationBox from "components/maintenance/MigrationBox";
import MonthlyCostWidget from "components/widgets/MonthlyCostWidget";
import { useResponsive } from "hooks/use-responsive";
import { useTranslate } from "locales";
import { useSettingsStore } from "store/settingsStore";

export default () => {
  const { t } = useTranslate();

  const settings = useSettingsStore();
  const lgUp = useResponsive("up", "lg");

  const onCheckAuthClick = () => {
    api.maintenance.checkConnection();
  };

  return (
    <Container maxWidth={settings.themeStretch ? false : "xl"}>
      <Stack direction="row" gap={4}>
        <MigrationBox />
        <MonthlyCostWidget />
      </Stack>
    </Container>
  );
};
