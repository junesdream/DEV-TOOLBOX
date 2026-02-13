{/* TOOL 1: PASSWORD GENERATOR */}
export function generatePassword(length: number = 16) {
  const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
  let retVal = "";
  for (let i = 0, n = charset.length; i < length; ++i) {
    retVal += charset.charAt(Math.floor(Math.random() * n));
  }
  return retVal;
}

{/* TOOL 2: UNIT CONVERTER */}
export function pxToRem(px: number, base: number = 16) {
  return px / base;
}


export function formatJSON(input: string) {
  try {
    const obj = JSON.parse(input);
    return JSON.stringify(obj, null, 2); // Formatiert mit 2 Leerzeichen Einzug
  } catch (e) {
    return "INVALID_JSON: Prüfe deine Syntax!";
  }
}