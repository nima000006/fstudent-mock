export type RequiredChangeDrawerContentProps = {
  close: () => void;
  requestId: number;
  requestStatus: number;
  activeEditBtn: boolean
  data: [
    {
      description: string;
      id: number;
      title: string;
    },
  ];
};
