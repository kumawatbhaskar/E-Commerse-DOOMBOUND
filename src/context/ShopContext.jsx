import { createContext } from "react";
import { products } from "../assets/assets";
import { useState } from "react";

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
    const [search, setSearch] = useState('');
    const [showSearch, setShowSearch] = useState(false)


    const value = {
        products, currency, delivery_fee,
        search,setSearch,showSearch,setShowSearch
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )

}

export default ShopContextProvider;