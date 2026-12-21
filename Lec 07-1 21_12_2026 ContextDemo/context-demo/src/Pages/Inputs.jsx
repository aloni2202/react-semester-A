import { useContext, useState } from "react"
import { HobbyContext } from "../HobbyContextProvider";

export default function Inputs(props) {
  const { AddHobby } = useContext(HobbyContext);
  const [name, setName] = useState('');
  const [times, setTimes] = useState('');


  return (
    <div>
      Name: <input type="text"
        value={name}
        placeholder="enter your name"
        onChange={(e) => setName(e.target.value)} /> <br />
      Times <input type="text"
        value={times}
        placeholder="eanter ur times"
        onChange={(e) => setTimes(Number(e.target.value))} /> <br />
      <button onClick={() => {
        AddHobby(name, times);
        setName('');
        setTimes('');
      }}>add hobby</button>
    </div>
  )
}
