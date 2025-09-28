import _ from 'lodash';

export function generateRandomId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getNestedProperty(obj: any, path: string): any {
  const parts = path.split('.');

  if (parts.length === 1) {
    return obj[path]; // Base case: return the value if it's a direct property
  }

  const currentPart = parts.shift(); // Remove the first part from the array
  const nextObj = currentPart ? obj[currentPart] : null;

  if (nextObj && typeof nextObj === 'object') {
    return getNestedProperty(nextObj, parts.join('.')); // Recursively search for the remaining parts
  } else {
    return undefined; // Property not found
  }
}

export const getIntValue = (val: number) => {
  // MEMO: Mostro solo il valore intero, tolgo quello che è presente deopo la virgola
  return Math.round(val);
};

export const byteToMB = (byte: number) => {
  return (byte / 1e6).toFixed(0).toString();
};

export function downloadBase64File(base64String: string, fileName: string) {
  const splittedB64 = base64String.split(',').filter((s) => s != null && s !== '');

  const type =
    splittedB64.length > 1
      ? splittedB64[0].replace('data:', '').replace(';base64', '')
      : 'application/octet-stream';
  const b64 = splittedB64.length > 1 ? splittedB64[1] : splittedB64[0];

  const byteCharacters = atob(b64);
  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const byteArray = new Uint8Array(byteNumbers);
  const blob = new Blob([byteArray], { type: type });

  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function isFunction(functionToCheck: any) {
  return functionToCheck && {}.toString.call(functionToCheck) === '[object Function]';
}

function internalGetDateString(d: Date) {
  if (d == null) {
    return null;
  }
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

function internalGetTimeString(d: Date) {
  if (d == null) {
    return null;
  }
  let str = `${d.getHours()}:`;
  if (d.getMinutes() < 10) {
    str += '0';
  }
  str += d.getMinutes();
  return str;
}

export function getDateString(dt: string | undefined | null) {
  if (dt == null) {
    return null;
  }
  const d = new Date(dt);
  return internalGetDateString(d);
}

export function getDateTimeString(dt: string | undefined | null) {
  if (dt == null) {
    return null;
  }
  const d = new Date(dt);
  return `${internalGetDateString(d)} ${internalGetTimeString(d)}`;
}

export function getTimeString(dt: string | undefined | null) {
  if (dt == null) {
    return null;
  }
  const d = new Date(dt);
  return internalGetTimeString(d);
}

export function getValueLabel(value: any | undefined, labelObj: Record<string, any>) {
  if (value == null) {
    return '-';
  }
  const found = labelObj[value];
  if (found != null) {
    return found;
  }
  return value;
}
export const replaceAll = function (str: string, search: string, replacement: string) {
  let newStr = '';
  if (_.isString(str)) {
    // maybe add a lodash test? Will not handle numbers now.
    newStr = str.split(search).join(replacement);
  }
  return newStr;
};

export const getWithRep = (str: string, replaceObj: any): string => {
  let tmp = str;
  Object.keys(replaceObj).forEach((key) => (tmp = replaceAll(tmp, `{${key}}`, replaceObj[key])));
  return tmp;
};
