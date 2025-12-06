import { Link } from "react-router-dom";

type Props = {
    to: string;
    bg: string;
    text: string;
    textcolor: string;
    onClick?: () => Promise<void>;
};

const NavigationLink = (props : Props) => {
    try {
        return(
            <Link 
            onClick={props.onClick}
            className="nav-link"
            to={props.to}
            style={{background : props.bg, color : props.textcolor }}
            >
                {props.text}
            </Link>
        );
        
    } catch (error) {
        console.log(error);
        
    }
    
};

export default NavigationLink;
