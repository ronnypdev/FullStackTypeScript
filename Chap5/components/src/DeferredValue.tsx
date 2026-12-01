import { type ChangeEvent, useDeferredValue, useState } from 'react';
import { defferedData, type DefferedMessage } from './DefererredData';

export default function DeferredValue() {
  const [filteTxt, setFilteTxt] = useState('');
  const [filteredMessages, setFilteredMessages] =
    useState<DefferedMessage[]>(defferedData);
  const deferredMessages = useDeferredValue(filteredMessages);

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      setFilteredMessages(
        defferedData.filter((data) => data.message.includes(e.target.value)),
      );
    } else {
      setFilteredMessages(defferedData);
    }
    setFilteTxt(e.target.value);
  };

  return (
    <div>
      <input type="text" value={filteTxt} onChange={onChange} />
      <br />
      <ul>
        {deferredMessages.map((message) => (
          <li key={message.id}>{message.message}</li>
        ))}
      </ul>
    </div>
  );
}
