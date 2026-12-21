import { createContext, useState } from "react";

import { v4 as uuidv4 } from 'uuid';

export const HobbyContext = createContext();

const hobbiesInit = [
  { id: 1, name: 'guitar', times: 3 },
  { id: 2, name: 'play', times: 4 }
];

export default function HobbyContextProvider(props) {
  const [hobbies, setHobbies] = useState(hobbiesInit);

  const AddHobby = (name, times) => {
    let newHobbies = [...hobbies, { id: uuidv4(), name, times }];
    console.log(newHobbies);
    setHobbies(newHobbies);
  }


  const RemoveHob = (id) => {
    let newHobs = hobbies.filter(hob => hob.id !== id);
    console.log(newHobs);
    setHobbies(newHobs);
  }

  return (
    <HobbyContext.Provider value={{ hobbies, AddHobby, RemoveHob }} >
      {props.children}
    </HobbyContext.Provider>
  )
}
