import { useAppDispatch } from "../../state/hooks";
import { useEffect } from "react";
import { logoutAuth } from "../../state/authentification/authentificationSlice";

export function Logout() {
    const dispatch = useAppDispatch();
    
    useEffect(() => {
        dispatch(logoutAuth());
    }, []);
}