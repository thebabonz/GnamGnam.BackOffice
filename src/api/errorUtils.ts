export function getErrorMessage(error: any): string {
  if (error.response) {
    if (error.response.data.errorCode != null) {
      return errors[error.response.data.errorCode + ''];
    } else {
      return error.response.data.message;
    }
  } else if (error.request) {
    return 'Network error';
  } else {
    return error.message;
  }
}

// TODO: Gestire traduzioni
const errors: Record<string, string> = {
  '1': "Errore dell'applicativo, contattare l'assistenza.",
  '2': 'Non è stato possibile inviare la notifica.',
  '100': "Non è possibile eliminare l'unità produttiva poiché ha un utente associato.",
  '101': 'non è possibile modificare il fornitore poiché è già stato associato.',
  '102': 'Non è possibile eliminare il fornitore poiché è già stato associato.',
  '103': 'Non è possibile modificare il checkAZC poiché è già stato associato.',
  '104': 'Non è possibile eliminare il checkAZC poiché è già stato associato.',
  '105': 'Non è possibile modificare il checkAZA poiché è già stato associato.',
  '106': 'Non è possibile eliminare il checkAZA poiché è già stato associato.',
  '107': "Non è possibile modificare l'articolo poiché è già stato associato.",
  '108': "Non è possibile eliminare l'articolo poiché è già stato associato.",
  '109': 'Non è possibile modificare la causa poiché è già stato associato.',
  '110': 'Non è possibile eliminare la causa poiché è già stato associato.',
  '111': 'Non è possibile modificare la factory poiché è già stato associato.',
  '112': 'Non è possibile eliminare la factory poiché è già stato associato.',
  '113': "Non è possibile modificare l'office poiché è già stato associato.",
  '114': "Non è possibile eliminare l'office poiché è già stato associato.",
  '115': 'Non è possibile modificare il supplier poiché è già stato associato.',
  '116': 'Non è possibile eliminare il supplier poiché è già stato associato.',
  '117': 'Non è possibile modificare la procedura poiché è già stata associata.',
  '118': 'Non è possibile eliminare la procedura poiché è già stata associata.',
  '119':
    "Non è possibile creare l'utente, massimo numero di utenti raggiunti per la licenza attiva",
  '120':
    "Non è possibile aggiornare l'utente, massimo numero di utenti raggiunti per la company di destinazione",

  '150': "Non è possibile eliminare l'entità perché è collegata ad altre entità",
  '151': 'Non è possibile eliminare il flusso perché è collegato ad altri flussi',
  '160': "L'unità produttiva è obbligatoria",
  '161': "L'agenzia è obbligatoria",
  '180': 'Operazione non permessa',
  '184': "L'agenzia non ha una licenza associata",
  '185': "L'agenzia non ha abbastanza crediti per la creazione della legal entity",
  '186': "L'agenzia non ha abbastanza crediti per la creazione dell'utenza",
  '187': 'Il cliente sta effettuando un downgrade che rimuoverà automaticamente persone o flussi',
  '191': "L'utenza di backoffice di tipo agenzia dev'essere collegata ad un'agenzia",

  '200': 'The password inserted is wrong.',
  '201': 'Non è possibile effettuare il login perchè la licenza non è attiva',
  '202': "L'utente non esiste",
  '203': 'Password errata',
  '300': 'Non è stato possibile duplicare il flusso',
};
