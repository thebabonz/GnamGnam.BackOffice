import { useParams } from 'src/routes/hooks/use-params';

import PageContainer from 'src/components/PageContainer';
import BoUserForm from 'src/components/boUsers/BoUserForm';

export default () => {
  const { id } = useParams();

  return (
    <PageContainer>
      <BoUserForm id={id} />
    </PageContainer>
  );
};
