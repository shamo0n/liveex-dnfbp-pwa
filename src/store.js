import { createStore } from 'redux';

const initialState = {
  USER_DETAIL: {},
  TOKEN: '',
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case 'USER_DETAIL': {
      return { ...state, USER_DETAIL: action.USER_DETAIL };
    }
    case 'TOKEN': {
      return { ...state, TOKEN: action.data };
    }
    default: {
      return state;
    }
  }
};

const store = createStore(reducer);

export default store;
