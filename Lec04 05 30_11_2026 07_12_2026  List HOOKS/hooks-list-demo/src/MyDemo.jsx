import { useEffect, useState } from "react";
import Inputs from "./Inputs";
import PersonsList from "./PersonsList";


export default function MyDemo(props) {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);
  const [data, setData] = useState({ num1: 1, num2: 2 });
  const [persons, setPersons] = useState(['avi', 'ben']);

  console.log('mydemo before');


  const btnAddOne = () => {
    //setCount(7);
    setCount(prevC => prevC + 1);
    setCount2(prevC2 => prevC2 + 2);
  }

  const btnAddData = () => {

    let num1 = 8;
    //setData({ num1, num2: data.num2 });
    setData({ ...data, num1 });
  }

  const delName = (name) => {
    console.log(name);
    let newP = persons.filter(per => per !== name);
    console.log(newP);
    setPersons(newP);
  }

  const updateName = (name) => {
    console.log(name);
    let newPersons = [...persons];
    let ind = newPersons.findIndex(per => per === name);
    newPersons[ind] += ":)";
    setPersons(newPersons);
  }

  const getName = (name) => {
    console.log(name);
    let newPersons = [...persons, name];
    console.log(newPersons);
    setPersons(newPersons);
  }

  useEffect(() => {
    console.log('effect');
  });

  useEffect(() => {
    console.log('effect count or count2');
  }, [count, count2]);

  useEffect(() => {
    console.log('did mount!');

    return () => {
      console.log('will unmount!');
    }
  }, []);


  console.log('mydemo after');

  return (
    <div style={{
      border: 'solid black 2px',
      margin: 10,
      padding: 10,

    }}>
      <h3>My Demo</h3> <br />
      <button onClick={btnAddData}>add data</button> <br />
      num1={data.num1} <br />
      num2={data.num2}<br />

      <button onClick={btnAddOne}>add1</button> <br />
      count={count} <br />
      count2={count2} <br />
      <hr />

      <Inputs sendName={getName} />
      <PersonsList
        persons={persons}
        updateName={updateName}
        delName={delName} />
    </div>
  )
}
