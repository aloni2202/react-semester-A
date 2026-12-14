import { Link, Outlet } from "react-router";

export default function Root(props) {
  let num = 7;

  return (
    <div>
      <h3>Root</h3>
      <Link style={{ margin: 10 }} to="page1">page1</Link> |
      <Link style={{ margin: 10 }} to="page2">page2</Link> |
      <Link style={{ margin: 10 }} to={"page3/" + num}>page3</Link> |
      <Link style={{ margin: 10 }} to="page4">page4</Link> 
      <br />
      start
      <Outlet />
      end
    </div>
  )
}
