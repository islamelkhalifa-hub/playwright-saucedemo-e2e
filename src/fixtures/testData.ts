// this domenstrate hoe to separate test data from test logic
export const validUser = {
  username: 'standard_user',
  password: 'secret_sauce'
};

export type CheckoutUser = {
  firstName: string;
  lastName: string;
  postalCode: string;
};

export const checkoutUserFactory = (): CheckoutUser => {
  return {
    firstName: 'Islam',
    lastName: 'Saeed',
    postalCode: '78701'
  };
};

export const productsToAdd = ['Sauce Labs Backpack', 'Sauce Labs Bolt T-Shirt'];
