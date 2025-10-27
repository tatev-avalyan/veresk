export type hostValue = string;

export interface IGetPersonalDataPolicy {
  (params: { host: hostValue }): Promise<any>;
}
