import { createContext } from "react";
import { products } from "../assets/assets";

{/*
- Context API avoids prop drilling.
- createContext() creates a context.
- Provider shares data with child components.
- useContext() reads shared data.
- props.children represents the content placed inside a component.
*/}
export const ShopContext = createContext();

const ShopContextProvider = (props) => {

    const currency ='$';
    const delivery_fee = 10;



    const value = {
        products, currency, delivery_fee
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )

}

export default ShopContextProvider;