import { call, put } from 'redux-saga/effects';
import { syncSaga } from 'sagas/sync';
import * as user from './User.action';

export function* isDemoUser(): Generator<any, void, any> {
  if (window.location.hostname === import.meta.env.VITE_DEMO_HOST) {
    const userInfo = yield call([localStorage, 'getItem'], 'userInfo');
    if (!userInfo) {
      yield call(
        [localStorage, 'setItem'],
        'userInfo',
        JSON.stringify({
          couchDB: {
            accounts: import.meta.env.VITE_DEMO_DB_ACCOUNTS,
            settings: import.meta.env.VITE_DEMO_DB_SETTINGS,
            tags: import.meta.env.VITE_DEMO_DB_TAGS,
            transactions: import.meta.env.VITE_DEMO_DB_TRANSACTIONS
          }
        })
      );
      yield syncSaga();
    }
    yield put(user.setDemoUser());
    yield put(user.signInSuccess());
  }
}

export function* isUserLoggedIn(): Generator<any, void, any> {
  const userInfo = yield call([localStorage, 'getItem'], 'userInfo');
  if (userInfo) yield put(user.signInSuccess());
}
