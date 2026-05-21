
function App() {
  let name = "virat kohli";
  name="raj";
  let age = 37;
  let team = "rcb";
  let run = 14058;
  let res = "";
  const username ="fg";
  

  if (run >= 10000) {
    res = "A grade player";
  } else {
    res = "downfall";
  }

  const players = ["virat", "rohit", "msd", "rahul", "bumrah"];
  const player = [
    { id: 1, name: "virat", team: "india" },
    { id: 2, name: "rohit", team: "india" },
    { id: 3, name: "msd", team: "india" },
    { id: 4, name: "rahul", team: "india" },

  ];


  return <>
    <div>
      <h2>World no 1 crickter: <b>{name}</b></h2>
      <p>Virat Age is: {age}</p>
      <p>Favourite team is: {team}</p>
      <p>Virat status: {res}</p>
      <p>{username}</p>
    </div>
    <div>
      <p>Players List:</p>
      {players.map(x => (
        <li>{x}</li>
      ))}
    </div>
    <div>
      <table border={2} width="100%">
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Team</th>
        </tr>
        {
          player.map(y=>(
            <tr>
              <td>{y.id}</td>
              <td>{y.name}</td>
              <td>{y.team}</td>
            </tr>
          ))
        }

      </table>
    </div>



  </>
}
export default App;