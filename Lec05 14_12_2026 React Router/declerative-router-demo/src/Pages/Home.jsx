import { useNavigate } from "react-router"

export default function Home(props) {
  const navigate = useNavigate();

  const btnGo2UWD = () => {
    let userObj = {
      userId: 1,
      userName: 'avi'
    };

    navigate('user', { state: userObj });
  }

  return (
    <div>
      <h3>Home</h3>
      <button onClick={() => navigate('about')} >go 2 About  Page</button> <br />
      <button onClick={btnGo2UWD} >go 2 User Page With Data</button>
    </div>
  )
}
