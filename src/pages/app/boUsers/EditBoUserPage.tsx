import { useParams } from 'routes/hooks/use-params';
import { Container } from '@mui/material';
import BoUserForm from 'components/boUsers/BoUserForm';

export default () => {
  const { id } = useParams();

  return (
    <Container>
      <BoUserForm id={id}></BoUserForm>
    </Container>
  );
};
