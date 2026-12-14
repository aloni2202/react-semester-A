import { useLocation } from "react-router"

export default function User(props) {
  const { state } = useLocation();
  let userObj = state;

  return (
    <div>
      <h3>User</h3>
      user id = {userObj.userId} <br />
      user name = {userObj.userName}
    </div>
  )
}
