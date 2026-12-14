import { useParams } from "react-router";

export default function Menu(props) {
  const params = useParams();
  return (
    <div>
      <h3>Menu</h3>
      user id = {params.userId}
    </div>
  )
}
