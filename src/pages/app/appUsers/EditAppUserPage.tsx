import { useParams } from 'routes/hooks/use-params';

import AppUserForm from 'components/appUsers/AppUserForm';
import { Container } from '@mui/material';

export default () => {
  const { id } = useParams();

  return (
    <Container>
      <AppUserForm id={id} />
    </Container>
  );
};
