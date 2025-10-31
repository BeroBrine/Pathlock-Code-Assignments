import type { ITask } from "../types/types";

export const mockData = (): Array<ITask> => {
  const data = [
    {
      id: "1",
      description: "testing",
      isCompleted: false,
    },

    {
      id: "2",
      description: "testing",
      isCompleted: true,
    },

    {
      id: "3",
      description: "testing",
      isCompleted: true,
    },
  ];

  return data;
};
