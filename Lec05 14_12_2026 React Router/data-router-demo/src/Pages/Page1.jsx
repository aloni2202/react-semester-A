import { useNavigate } from "react-router"

export default function Page1(props) {
  const navigate = useNavigate();

  const btnGo2UWD = () => {
    let userObj = {
      userId: 1,
      userName: 'avi'
    };



    navigate('/user', { state: userObj });
  }

  return (
    <div>
      <h3>Page1</h3>
      <button onClick={() => navigate('/page2')} >go 2 page2</button> <br />
      <button onClick={btnGo2UWD} >go 2 user WD</button>
    </div>
  )
}
