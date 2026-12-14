import axios from 'axios';
export type Expert = {
  name: string;
  image: string;
  intro1: string;
  intro2: string;
  closing: string;
  career: Array<string>;
};

export type ResExperts = {
  sheet: string;
  count: number;
  items: Array<Expert>;
};

export const getExperts: () => Promise<ResExperts> = async () => {
  const data = await axios.get(
    'https://script.google.com/macros/s/AKfycbwbmx9ySY4QoIUrdvZNh9Gwrb4D8px_cOfnxhcVlg4G_q7KTZq2dh92nyX0HZVmwKVI/exec?sheet=experts',
  );

  return data.data;
};
