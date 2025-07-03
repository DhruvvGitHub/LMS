import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom";
import { useLoadUserQuery } from "@/features/api/authApi";
import LoadingScreen from "./loader/LoadingScreen";

export const ProtectedRoute = ({children}) => {
    const {isAuthenticated} = useSelector(store=>store.auth);
    const {isLoading, isFetching, isUninitialized} = useLoadUserQuery();

    if (isLoading || isFetching || isUninitialized) {
       return <LoadingScreen / >
    }

    if(!isAuthenticated){
        return <Navigate to="/login"/>
    }

    return children;
}

export const AuthenticatedUser = ({children}) => {
    const {isAuthenticated} = useSelector(store=>store.auth);

    if(isAuthenticated){
        return <Navigate to="/"/>
    }

    return children;
}

export const AdminProtectedRoute = ({children}) => {
    const {user, isAuthenticated} = useSelector(store=>store.auth);
    const {isLoading, isFetching, isUninitialized} = useLoadUserQuery();

    if (isLoading || isFetching || isUninitialized) {
        return null; // Or <LoadingScreen /> if you want a spinner
    }

    if(!isAuthenticated){
        return <Navigate to="/login"/>
    }

    if(user?.role !== "instructor"){
        return <Navigate to="/"/>
    }

    return children;
}