

export default function PersonsList(props) {

  // let personsStr = props.persons.map((per, ind) => {
  //   console.log(ind);
  //   return <li key={ind}>{per}</li>;
  // });



  let personsStr = props.persons.map((per, ind) =>
    <li key={ind}>{per}
      <span style={{ color: 'red', cursor: 'crosshair' }}
        onClick={() => props.delName(per)}
      > X </span>
      <span style={{ color: 'blue', cursor: 'crosshair' }}
        onClick={() => props.updateName(per)}
      > U </span>
    </li>
  );


  return (
    <div style={{ border: 'solid green 2px', margin: 10, padding: 10 }}>
      <h3>PL:</h3>
      <ul>
        {personsStr}
      </ul>
    </div>
  )
}
