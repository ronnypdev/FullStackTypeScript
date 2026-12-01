export type DefferedMessage = {
  id: number;
  message: string;
};

const count = 30000;

export const defferedData: DefferedMessage[] = new Array(count);
for (let i = 0; i < count; i++) {
  defferedData[i] = { id: i + 1, message: 'My id is ' + i + i };
}
