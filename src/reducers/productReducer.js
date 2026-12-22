// Every change to the product list goes through this reducer.

export const ACTIONS = {
  FETCH_PRODUCTS: 'FETCH_PRODUCTS',
  ADD_PRODUCT: 'ADD_PRODUCT',
  UPDATE_PRODUCT: 'UPDATE_PRODUCT',
  DELETE_PRODUCT: 'DELETE_PRODUCT',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
};

export const initialState = {
  products: [],
  loading: true,
  loaded: false, // becomes true once we have a product list to work with
  error: null,
};

export function productReducer(state, action) {
  switch (action.type) {
    // payload: the full array of products
    case ACTIONS.FETCH_PRODUCTS:
      return { products: action.payload, loading: false, loaded: true, error: null };

    // payload: the new product (placed first so it is visible straight away)
    case ACTIONS.ADD_PRODUCT:
      return { ...state, products: [action.payload, ...state.products] };

    // payload: the edited product
    case ACTIONS.UPDATE_PRODUCT:
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.payload.id ? action.payload : product
        ),
      };

    // payload: the id of the product to remove
    case ACTIONS.DELETE_PRODUCT:
      return {
        ...state,
        products: state.products.filter((product) => product.id !== action.payload),
      };

    // payload: true or false
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload, error: null };

    // payload: the message to show
    case ACTIONS.SET_ERROR:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
