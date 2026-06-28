import { Stack, Container } from 'src/design';
import { useSettingsStore } from 'src/store/settingsStore';

import MonthlyCostWidget from 'src/components/widgets/MonthlyCostWidget';

export default () => {
  const settings = useSettingsStore();

  return (
    <Container maxWidth={!settings.compactLayout ? false : 'xl'}>
      <Stack direction="row" gap={4}>
        <MonthlyCostWidget />
      </Stack>
    </Container>
  );
};
