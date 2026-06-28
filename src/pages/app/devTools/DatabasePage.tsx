import { useState, useEffect } from 'react';

import api from 'src/api';
import { useTranslate, LangDictionaryEnum } from 'src/locales';
import { Card, Button, Container, Typography, CardContent } from 'src/design';

import LoadingWrapper from 'src/components/common/LoadingWrapper';

export default function DatabasePage() {
  const { t } = useTranslate();
  const [loading, setLoading] = useState(true);
  const [pendingMigrations, setPendingMigrations] = useState<number>();
  useEffect(() => {
    setLoading(true);
    api.devTools
      .getPendingMigrations()
      .then((pm) => {
        setPendingMigrations(pm);
      })
      .finally(() => setLoading(false));
  }, []);

  const onAlignDbClick = () => {
    setLoading(true);
    api.devTools
      .applyPendingMigrations()
      .then(() => setPendingMigrations(0))
      .finally(() => setLoading(false));
  };
  return (
    <Container>
      <Card>
        <CardContent>
          <Typography sx={{ fontSize: 14 }} color="text.secondary" gutterBottom>
            {t(LangDictionaryEnum.DEVTOOLS_DB_CARD_TITLE)}
          </Typography>
          <LoadingWrapper loading={loading}>
            <Typography variant="h5" component="div">
              {pendingMigrations === 0 ? (
                t(LangDictionaryEnum.DEVTOOLS_DB_LABEL_ALIGNED)
              ) : (
                <div>
                  {t(LangDictionaryEnum.DEVTOOLS_DB_LABEL_PENDING, {
                    count: pendingMigrations?.toString() ?? '',
                  })}
                  <Button onClick={() => onAlignDbClick()}>{t(LangDictionaryEnum.DEVTOOLS_DB_BTN_ALIGN_LABEL)}</Button>
                </div>
              )}
            </Typography>
          </LoadingWrapper>
        </CardContent>
      </Card>
    </Container>
  );
}
