import { format } from "util";
import { GET_ETH_PRICE, GET_ETH_PRICE_FAILURE, GET_ETH_PRICE_SUCCESS } from "./ether_action_types";
import { ethers } from "ethers";

const initialState = {
    loading: true,
    ethbtc: "0",
    ethbtc_time: "",
    ethusd: "",
    ethusd_time: "",
    ethSupply: "0",
    error: null
}

export default function ethPriceReducer(state = initialState, action){
    switch(action.type){
        case GET_ETH_PRICE:
            return {...state, loading: true}
        case GET_ETH_PRICE_SUCCESS:
            const currentState = {}
            currentState.loading = false
            currentState.ethbtc = `BTC ${parseFloat(action.payload.ethPrice.ethbtc).toFixed(6)}`
            currentState.ethusd = `$ ${parseFloat(action.payload.ethPrice.ethusd).toFixed(6)}`
            currentState.ethusd_time = formatTimestamp(action.payload.ethPrice.ethusd_timestamp) 
            currentState.ethbtc_time = formatTimestamp(action.payload.ethPrice.ethbtc_timestamp) 
            currentState.ethSupply = ethers.formatEther(action.payload.ethSupply)
            return currentState
        case GET_ETH_PRICE_FAILURE:
            return {...state, loading: false, error: action.payload}
        default:
            return state
    }
}

function formatTimestamp(unixTs) {
  if (!unixTs) return "";

  const date = new Date(unixTs * 1000); // Unix → JS Date
  const now = new Date();

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const isYesterday =
    date.getDate() === now.getDate() - 1 &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const timeString = date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  if (isToday) return `Today ${timeString}`;
  if (isYesterday) return `Yesterday ${timeString}`;

  return date.toLocaleDateString([], {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }) + ` ${timeString}`;
}
