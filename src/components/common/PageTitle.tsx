import { Typography } from "src/design";

type PropsType = {
  title: string;
};

export default function PageTitle({ title }: PropsType) {
  return (
    <Typography variant='h3' align='center' sx={{ marginBottom: (theme) => theme.spacing(3) }}>
      {title}
    </Typography>
  );
}
