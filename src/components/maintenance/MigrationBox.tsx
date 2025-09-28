import { LoadingButton } from "@mui/lab";
import { Card, CardContent, CircularProgress, Stack } from "@mui/material";
import api from "api";
import { useEffect, useState } from "react";
import { useToastStore } from "store/toastStore";

export default function MigrationBox() {
  const { success, error } = useToastStore();

  const [missedMigrationsCount, setMissedMigrationsCount] = useState<number>();
  useEffect(() => {
    api.maintenance.getMissedMigrationsCount().then((res) => {
      setMissedMigrationsCount(res);
    });
  }, []);

  const [applyMigrationsLoading, setApplyMigrationsLoading] = useState(false);

  const handleApplyMigrations = () => {
    setApplyMigrationsLoading(true);
    api.maintenance
      .applyMigrations()
      .then(() => {
        setMissedMigrationsCount(0);
        // success("Migrations applied succesfully!");
        success("Migrazioni applicate con successo!");
      })
      .catch(() => {
        // error("Error applying migrations");
        error("Errore nell'applicazione delle migrazioni");
      })
      .finally(() => setApplyMigrationsLoading(false));
  };

  return (
    <Card
      sx={{
        padding: 2,
        width: 300,
        height: 300,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CardContent>
        <Stack gap={2} justifyContent={"center"} alignItems={"center"}>
          <Stack direction={"row"} gap={2}>
            Migrazioni mancanti:{" "}
            {missedMigrationsCount != null ? (
              missedMigrationsCount
            ) : (
              <CircularProgress size={24} />
            )}
          </Stack>
          {missedMigrationsCount != null && missedMigrationsCount > 0 && (
            <LoadingButton
              variant="contained"
              color="primary"
              onClick={handleApplyMigrations}
            >
              Allinea database
            </LoadingButton>
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}
