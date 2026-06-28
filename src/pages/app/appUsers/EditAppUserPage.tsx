import { useParams } from 'src/routes/hooks/use-params';

import PageContainer from 'src/components/PageContainer';
import AppUserForm from 'src/components/appUsers/AppUserForm';

export default () => {
  const { id } = useParams();

  return (
    <PageContainer>
      <AppUserForm id={id} />
    </PageContainer>
  );
};
