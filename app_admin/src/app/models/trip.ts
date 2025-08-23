export interface Trip {
  _id?: string;
  code: string;
  name: string;
  length: number | string;
  start: string;     
  endDate: string;    
  resort?: string;
  perPerson?: number | string;
  image?: string;
  description?: string;
}
