import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const checkAuth = (Component) => {
    function Wrapper(props) {
        const user = useSelector((store) => store.auth.user);
        const navigate = useNavigate();

        useEffect(() => {
            if (!user) {
                navigate("/login");
            }
        }, [user]);

        return user ? <Component {...props} /> : null;
    }

    return Wrapper;
};

export default checkAuth;
