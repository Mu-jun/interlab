export type PostField = {
  key: string;
  name: string;
  value: unknown;
};

export const postContact: (
  type: string,
  body: PostField[],
) => Promise<void> = async (type, body) => {
  await fetch(
    'https://script.google.com/macros/s/AKfycbwbmx9ySY4QoIUrdvZNh9Gwrb4D8px_cOfnxhcVlg4G_q7KTZq2dh92nyX0HZVmwKVI/exec?sheet=' +
      type,
    {
      method: 'POST',
      body: JSON.stringify(body),
    },
  );
};
