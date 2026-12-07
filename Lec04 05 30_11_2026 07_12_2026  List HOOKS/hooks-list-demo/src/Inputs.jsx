import { useState } from "react";


export default function Inputs(props) {
  const [name, setName] = useState('');

  // let name = '';

  const btnAddPerson = () => {
    props.sendName(name);
    setName('');
  }

  const cngName = (e) => {
    setName(e.target.value.toUpperCase());
  }

  return (
    <div style={{ border: 'solid red 2px', margin: 10, padding: 10 }}>
      <h3>Inputs</h3>
      NAME: <input type="text" onChange={cngName}
        value={name}
        placeholder="eanter  ur name..." /> <br />
      <button onClick={() => {
        props.sendName(name); setName('');
      }} >Add Person</button>
    </div>
  )
}
