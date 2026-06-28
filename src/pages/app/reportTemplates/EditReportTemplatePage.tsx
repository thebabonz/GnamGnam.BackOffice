import { useParams } from 'src/routes/hooks/use-params';

import { Container } from 'src/design';

import ReportTemplateForm from 'src/components/reportTemplates/ReportTemplateForm';

export default () => {
  const { id } = useParams();

  return (
    <Container>
      <ReportTemplateForm id={id} />
    </Container>
  );
};
