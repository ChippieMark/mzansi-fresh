# Sprint 2 Code Review

## 1. Self-Review

I reviewed my own code, focusing on long functions, unclear variable names, repeated code and security.

### Findings

- Some cart functions repeated the same save and render commands.
- The cart validation function used variable names that could be clearer.
- The renderCart() function handled both displaying cart items and calculating totals.
- Database credentials were stored using environment variables instead of being hardcoded.
- The `.env` file is included in `.gitignore` and is not tracked by Git.

## 2. Improvements Made

1. Created an `updateCartDisplay()` helper function to reduce repeated code.
2. Improved variable naming in `cart.js` by changing `item` to `cartItem`.
3. Created a separate `calculateCartTotals()` function to handle subtotal, VAT and total calculations.

## 3. Testing

- Checked JavaScript syntax using Node.js.
- Ran the cart unit tests.
- All four unit tests passed.
- Tested the product catalogue in the browser.
- Confirmed product search works.
- Confirmed products can be added to the cart.
- Confirmed subtotal, VAT and total calculations work.

## 4. Security Review

- Database credentials are loaded through environment variables.
- No actual passwords were found hardcoded in the reviewed files.
- The `.env` file is excluded through `.gitignore`.
- Confirmed `.env` is not tracked by Git.

## 5. Conclusion

The self-review helped identify areas where the code could be cleaner and easier to maintain. Three improvements were made and tested successfully. The catalogue, search and shopping cart were also demonstrated successfully.
