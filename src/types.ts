export type Gender = "boys" | "girls";

export interface Item {
  size: number;
  gender: Gender;
  quantity: number;
  rate: number;
}

export interface Invoice {
  id: string;
  invoiceNo: string;
  customerName: string;
  date: string;
  items: Item[];
  prevBalance: number;
  receivedAmount: number;
  extraAmount: number;
  extraDescription: string;
  pocketAmount: number;
  dupattaQty: number;
  dupattaRate: number;
  totalAmount: number;
  remainingBalance: number;
}

export interface CustomerType {
  id: string;
  name: string;
  rates: {
    boys: { [key: number]: number };
    girls: { [key: number]: number };
  };
}
