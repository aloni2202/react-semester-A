import { useContext } from "react"
import { HobbyContext } from "../HobbyContextProvider";

export default function HobbiesList(props) {
  const { hobbies, RemoveHob } = useContext(HobbyContext);

  let hobbieStr = hobbies.map(hob =>
    <div key={hob.id}>        id={hob.id}      name= {hob.name}      times={hob.times}
      <span onClick={() => RemoveHob(hob.id)}> X </span> </div>
  );

  return (
    <div>
      Hobbies List:
      {hobbieStr}
    </div>
  )
}
