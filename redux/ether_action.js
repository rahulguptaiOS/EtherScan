import { GET_ETH_PRICE, GET_ETH_PRICE_FAILURE, GET_ETH_PRICE_SUCCESS, GET_TRANSACTIONS, GET_TRANSACTIONS_FAILURE, GET_TRANSACTIONS_SUCCESS } from './ether_action_types'

export const getBlocksAction = () => {
    return {
        type: GET_ETH_PRICE
    }
}

export const getBlocksSuccessAction = (parameters) => {
    console.log("getBlocksSuccessAction:", parameters)
    return {
        type: GET_ETH_PRICE_SUCCESS,
        payload: parameters
    }
}

export const getBlocksFailureAction = (parameters) => {
    return {
        type: GET_ETH_PRICE_FAILURE,
        payload: parameters
    }
}

export const getTransactionsAction = (parameters) => {
    return {
        type: GET_TRANSACTIONS
    }
}

export const getTransactionsSuccessAction = (parameters) => {
    return {
        type: GET_TRANSACTIONS_SUCCESS,
        payload: parameters
    }
}

export const getTransactionsFailureAction = (parameters) => {
    return {
        type: GET_TRANSACTIONS_FAILURE,
        payload: parameters
    }
}