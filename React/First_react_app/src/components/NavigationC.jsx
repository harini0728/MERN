import {useNavigate} from "react-router-dom";

function NavigationC()
{
    const SetPage=useNavigate();
    function display()
    {
        useNavigate("/");
    }
    return (
        <>
        <p></p>
        </>
    )
}