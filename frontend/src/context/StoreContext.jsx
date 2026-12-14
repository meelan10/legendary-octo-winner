import { useEffect, useState } from "react";
import { StoreContext } from "./StoreContextDefinition";
import { food_list } from "../assets/assets";
import { apiRequest, getImageUrl } from "../services/api";

export { StoreContext };

const StoreContextProvider = (props) => {
  const [foodList, setFoodList] = useState(food_list);
  const [cartItems, setCartItems] =useState({});
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  useEffect(() => {
    apiRequest("/api/food/list")
      .then((result) => {
        if (Array.isArray(result.data) && result.data.length > 0) {
          setFoodList(
            result.data.map((item) => ({
              ...item,
              image: getImageUrl(item.image),
            })),
          );
        }
      })
      .catch(() => {
        // The bundled menu remains available when the API is offline.
      });
  }, []);

  useEffect(() => {
    if (!token) {
      setCartItems({});
      return;
    }

    apiRequest("/api/cart/get", {
      method: "POST",
      headers: { token },
    })
      .then((result) => setCartItems(result.cartData || {}))
      .catch(() => setCartItems({}));
  }, [token]);

  const saveToken = (nextToken) => {
    localStorage.setItem("token", nextToken);
    setToken(nextToken);
  };

  const login = async (email, password) => {
    const result = await apiRequest("/api/user/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    saveToken(result.token);
  };

  const register = async (name, email, password) => {
    const result = await apiRequest("/api/user/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    saveToken(result.token);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setCartItems({});
  };

  const addToCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
    if (token) {
      apiRequest("/api/cart/add", {
        method: "POST",
        headers: { token },
        body: JSON.stringify({ itemId }),
      }).catch(() => {
        setCartItems((prev) => ({
          ...prev,
          [itemId]: Math.max(0, (prev[itemId] || 1) - 1),
        }));
      });
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) - 1),
    }));
    if (token) {
      apiRequest("/api/cart/remove", {
        method: "POST",
        headers: { token },
        body: JSON.stringify({ itemId }),
      }).catch(() => {});
    }
  };

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = foodList.find((product) => product._id === item);
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  const placeOrder = async (address) => {
    const items = foodList
      .filter((item) => cartItems[item._id] > 0)
      .map((item) => ({
        itemId: item._id,
        name: item.name,
        price: item.price,
        quantity: cartItems[item._id],
      }));
    const amount = getTotalCartAmount() + (items.length > 0 ? 2 : 0);

    const result = await apiRequest("/api/order/place", {
      method: "POST",
      headers: { token },
      body: JSON.stringify({ items, amount, address }),
    });
    setCartItems({});
    return result;
  };

  const contextValue = {
      food_list: foodList,
      cartItems,
      setCartItems,
      addToCart,
      removeFromCart,
      getTotalCartAmount,
      token,
      login,
      register,
      logout,
      placeOrder,
  };
  
  return (
    <StoreContext.Provider value = {contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;