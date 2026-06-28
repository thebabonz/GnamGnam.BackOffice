import type { ReactNode } from 'react';

import { useMemo, useState, useEffect } from 'react';

import { Box, Card, List, Divider, TextField, ListItemIcon, ListItemText, ListItemButton } from 'src/design';

import Icon from '../../design/components/GenericIcon';
import EmptyContent from './EmptyContent';
import { Scrollbar } from '../../design/components/scrollbar';

type PropsType<T> = {
  list: T[];
  autoselectAfterCreation?: boolean;
  showAddAlways?: boolean;
  onSearch: (elem: T, search: string) => boolean;
  onRender: (elem: T) => string | ReactNode | undefined;
  onSelect: (elem: T) => Promise<void>;
  onAdd?: (val: string) => Promise<T> | void;
};

export default function SearchableList<T>({
  list,
  autoselectAfterCreation = false,
  showAddAlways = false,
  onSearch: search,
  onRender: render,
  onSelect,
  onAdd,
}: PropsType<T>) {
  const [input, setInput] = useState('');

  const [fitleredList, setFilteredList] = useState(list);

  const isInputInserted = useMemo(() => input != null && input.length > 0, [input]);

  useEffect(() => {
    let fList = list;
    if (isInputInserted) {
      fList = fList.filter((elem) => search(elem, input));
    }

    setFilteredList(fList);
  }, [list, input]);

  const handleAdd = () => {
    if (onAdd != null) {
      const retFnc = onAdd(input);
      if (retFnc != null) {
        retFnc.then((e) => {
          if (autoselectAfterCreation) {
            onSelect(e);
          }
        });
      }
    }
  };

  return (
    <>
      <TextField
        sx={{
          marginBottom: (theme) => theme.spacing(1),
        }}
        fullWidth
        value={input}
        onChange={(e) => setInput(e.target.value)}
        // label='Seleziona entità'
      />
      <Box
        sx={{
          flexGrown: 1,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          paddingBottom: (theme) => theme.spacing(2),
        }}
      >
        <Scrollbar sx={{ flexGrow: 1 }}>
          <Card>
            <List>
              {fitleredList.map((elem, idx) => {
                let renderedElem = render(elem);
                if (typeof renderedElem === 'string') {
                  renderedElem = <ListItemText secondary={renderedElem} />;
                }
                return (
                  <>
                    {idx > 0 && <Divider />}
                    <ListItemButton onClick={() => onSelect(elem)}>{renderedElem}</ListItemButton>
                  </>
                );
              })}

              {showAddAlways ? (
                <ListItemButton onClick={() => handleAdd()}>
                  <ListItemIcon>
                    <Icon icon="typcn:plus" width={24} color="success" />
                  </ListItemIcon>
                  <ListItemText>
                    <Box sx={{ fontWeight: 'regular', fontStyle: 'italic' }}>Aggiungi</Box>
                  </ListItemText>
                </ListItemButton>
              ) : (
                isInputInserted && (
                  <ListItemButton onClick={() => handleAdd()}>
                    <ListItemIcon>
                      <Icon icon="typcn:plus" width={24} color="success" />
                    </ListItemIcon>
                    <ListItemText>
                      <Box sx={{ fontWeight: 'regular', fontStyle: 'italic' }}>
                        Aggiungi <strong>{input}</strong>
                      </Box>
                    </ListItemText>
                  </ListItemButton>
                )
              )}

              {fitleredList.length == 0 && !isInputInserted && <EmptyContent />}
            </List>
          </Card>
        </Scrollbar>
      </Box>
    </>
  );
}
