import { useParams } from "routes/hooks/use-params";

import { Container } from "@mui/material";
import ReportTemplateForm from "components/reportTemplates/ReportTemplateForm";

export default () => {
  const { id } = useParams();

  return (
    <Container>
      <ReportTemplateForm id={id}></ReportTemplateForm>
    </Container>
  );
};
