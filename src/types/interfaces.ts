export interface ISalary {
  employeeName: string;
  basicPay: string;
  hra: string;
  da: string;
  bonus: string;
  pfDeduction: string;
  tax: string;
}

export interface ICalSalary {
  employeeName: string;
  basicPay: number;
  hra: number;
  da: number;
  bonus: number;
  pfDeduction: number;
  tax: number;
}

export interface IError {
  employeeName?: string;
  basicPay?: string;
  hra?: string;
  da?: string;
  bonus?: string;
  pfDeduction?: string;
  tax?: string;
}
