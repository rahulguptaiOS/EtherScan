import { call, put, takeEvery, all } from 'redux-saga/effects'
import { ethers } from "ethers";
import { GET_ETH_PRICE } from './ether_action_types'
import { getBlocksFailureAction, getBlocksSuccessAction } from './ether_action'
import api from './api';
import Constants from 'expo-constants';

const { API_KEY, BASE_URL } = Constants.expoConfig?.extra ?? {};

export function* ethPriceSaga(){
    yield takeEvery(GET_ETH_PRICE, fetchETHPrice)
}

function* fetchETHPrice() {
  try {
    const [ethPrice, ethSupply] = yield all([
        call(api.get, `/api?module=stats&action=ethprice&apikey=${API_KEY}`),
        call(api.get, `/api?module=stats&action=ethsupply&apikey=${API_KEY}`)
    ]);
    yield put(getBlocksSuccessAction({
        ethPrice: ethPrice.data.result,
        ethSupply: ethSupply.data.result
    }));
  } catch (e) {
    yield put(getBlocksFailureAction(e?.message ?? 'Failed to fetch'));
  }
}

export default function* rootSaga() {
  yield all([ethPriceSaga()]);
}