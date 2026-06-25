import { Fragment } from "react/jsx-runtime";
import Counter from "./components/Counter";
import Header from "./components/Header";
import Auth from "./components/Auth";
import UserProfile from "./components/UserProfile"
import { useSelector } from "react-redux";

function App() {

const isLoggedIn= useSelector(state=>state.auth.isAuthenticated);

  return (
    <Fragment>
      <Header />
      {isLoggedIn && <UserProfile/>}
      {!isLoggedIn && <Auth/>}
      <Counter />
    </Fragment>
  );
}

export default App;
