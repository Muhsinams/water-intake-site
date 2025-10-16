import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const checkGuest = (Component) => {
    return function Wrapper(props) {
        const user = useSelector((store) => store.auth.user);
        const navigate = useNavigate();
        const [checked, setChecked] = useState(false);

        useEffect(() => {
            if (user) {
                navigate('/dashboard');
            } else {
                setChecked(true);
            }
        }, [user, navigate]);

        // Only render login/register if we are sure user is NOT logged in
        return checked ? <Component {...props} /> : null;
    };
};

export default checkGuest;
