export type SubmitForm = {
  email: string;
  phone: string;
  codes: {
    label: string;
    title: string;
    value: string;
    key: number;
    item: {
      id: number;
      title: string;
      value: string;
    };
    code: number;
  };
};
