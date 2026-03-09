import { auth } from "../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Login(){

  const navigate = useNavigate();

  const login = async () => {

    const provider = new GoogleAuthProvider();

    try{

      const result = await signInWithPopup(auth, provider);

      console.log("User:", result.user);

      // redirect to dashboard after login
      navigate("/dashboard");

    }catch(err){

      console.log("Login error:", err);

    }

  };

  return(

    <button onClick={login}>
      Sign in with Google
    </button>

  )

}

export default Login;