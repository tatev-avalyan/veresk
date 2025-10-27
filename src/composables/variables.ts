export function useVariables() {
  const { appSettings } = window as any;

  // ГУП РО "ИВЦ ЖКХ" Ростовская обл.
  const isRostovZKH = (): boolean => {
    return appSettings.apiUrl.split('/').includes('rostov-zkh');
  }

  // Гранель ЖКХ
  const isGranel = (): boolean => {
    return appSettings.apiUrl.split('/').includes('komfortnew');
  }

  const isDgservice = (): boolean => {
    return appSettings.apiUrl.split('/').includes('dgservicnew');
  }

  const isNdrcamera = (): boolean => {
    return appSettings.apiUrl.split('/').includes('ndrcamera');
  }

  return {
    isRostovZKH,
    isGranel,
    isDgservice,
    isNdrcamera
  }
}