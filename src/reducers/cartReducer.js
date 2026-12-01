export const coupons = {
	SAVE10: 10,
	SAVE20: 20,
	SAVE30: 30,
};

export const CART_ACTIONS = {
	ADD_ITEM: "ADD_ITEM",
	REMOVE_ITEM: "REMOVE_ITEM",
	CHANGE_QUANTITY: "CHANGE_QUANTITY",
	CLEAR_CART: "CLEAR_CART",
	APPLY_COUPON: "APPLY_COUPON",
	REMOVE_COUPON: "REMOVE_COUPON",
};

export const initialCartState = {
	items: [],
	coupon: null,
	couponError: null,
};

export const loadCartData = () => {
	const cartData = localStorage.getItem("cartData");
	if (cartData) {
		try {
			return { ...JSON.parse(cartData), couponError: null };
		} catch (error) {
			return initialCartState;
		}
	} else return initialCartState;
};

export const cartReducer = (state, action) => {
	switch (action.type) {
		case CART_ACTIONS.ADD_ITEM: {
			if (action.payload.stock === 0) {
				return state;
			}
			const existingItem = state.items.find(
				(item) => item.id === action.payload.id,
			);
			if (existingItem) {
				return {
					...state,
					items: state.items.map((item) => {
						if (item.id === action.payload.id) {
							return {
								...item,
								quantity: Math.min(item.quantity + 1, item.stock),
							};
						}
						return item;
					}),
				};
			}
			return {
				...state,
				items: [
					...state.items,
					{
						id: action.payload.id,
						title: action.payload.title,
						price: action.payload.price,
						thumbnail: action.payload.thumbnail,
						stock: action.payload.stock,
						quantity: 1,
					},
				],
			};
		}

		case CART_ACTIONS.REMOVE_ITEM:
			return {
				...state,
				items: state.items.filter((item) => item.id !== action.payload),
			};
		case CART_ACTIONS.CHANGE_QUANTITY:
			return {
				...state,
				items: state.items.map((item) => {
					if (item.id === action.payload.id) {
						return {
							...item,
							quantity: Math.max(
								1,
								Math.min(action.payload.quantity, item.stock),
							),
						};
					}
					return item;
				}),
			};
		case CART_ACTIONS.CLEAR_CART:
			return { ...state, items: [] };

		case CART_ACTIONS.APPLY_COUPON:
			if (coupons[action.payload.toUpperCase().trim()]) {
				return {
					...state,
					coupon: action.payload.toUpperCase().trim(),
					couponError: null,
				};
			}
			return { ...state, couponError: "This coupon code is not valid." };

		case CART_ACTIONS.REMOVE_COUPON:
			return { ...state, coupon: null, couponError: null };
		default:
			console.warn(`Unknown cart action: ${action.type}`);
			return state;
	}
};
