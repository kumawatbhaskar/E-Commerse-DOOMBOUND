import { createContext, useEffect } from "react";
import { products } from "../assets/assets";
import { useState } from "react";
import { toast } from "react-toastify";
import {useNavigate} from "react-router-dom"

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
    const [cartItems , setCartItems] = useState({})
    const navigate = useNavigate(); // from react rounter dom

    const addToCart = async (itemId, size) => {

          if (!size) { // size select krna hoga wrna 
            toast.error('Select Product Size!!');
            return;
          }

        let cartData = structuredClone(cartItems);

        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] += 1;
            }
            else {
                cartData[itemId][size] = 1;
            }
        }
        else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData);

    }


    const getCartCount = () => {
        let totalCount = 0;
        for(const items in cartItems){ //iterate item
            for(const item in cartItems[items]){//iterate item size
                try {
                    if(cartItems[items][item] > 0) { //in the cart item we hv product with a perticular size
                        totalCount += cartItems[items][item];
                    }
                } catch (error) {
                    
                }

            }
        }
        return totalCount
    }


    const updateQuantity = async (itemId, size, quantity) => {
        
        let cartData = structuredClone(cartItems);

        cartData[itemId][size] = quantity

        setCartItems(cartData)
    }

    // useEffect(() => {
    //     console.log(cartItems);
    // }, [cartItems])


    const getCartAmount =  ()=> {
        let totalAmount = 0;
        for(const items in cartItems){
            let itemInfo = products.find((product) => product._id === items);
            for(const item in cartItems[items]){
                try {
                    if(cartItems[items][item] > 0){
                        totalAmount += itemInfo.price * cartItems[items][item];
                    }
                } catch (error) {
                    
                }
            }
        }
        return totalAmount;
    }

    const value = {
        products, currency, delivery_fee,
        search,setSearch,showSearch,setShowSearch,
        cartItems,addToCart,
        getCartCount,updateQuantity,
        getCartAmount, navigate
    }

    return (
        <ShopContext.Provider value={value}>
            {props.children}
        </ShopContext.Provider>
    )

}

export default ShopContextProvider;