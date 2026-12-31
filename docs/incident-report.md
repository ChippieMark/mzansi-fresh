# Mzansi Fresh – Performance Incident Report

## 1. Incident Overview

The Mzansi Fresh admin orders page experienced performance problems when handling a large number of customer orders. The page became slow because it attempted to retrieve and display thousands of orders at once.

A performance test was conducted by inserting 5,000 test orders into the database.

## 2. Impact

The large number of orders affected the loading speed of the admin dashboard. This made it difficult for administrators to access and manage customer orders efficiently.

## 3. Root Cause

The main causes were:

- The admin orders API retrieved all orders without pagination.
- The database did not have an index on the order_date column.
- Loading thousands of records increased the amount of data transferred to the browser.

## 4. Performance Measurements

### Before the Fix

- Orders tested: 5,000 test orders.
- API request duration: 57 ms.
- Response size: approximately 1,385 KB.
- All orders were retrieved in one request.

### After the Fix

- API request duration: 14.03 ms.
- Orders displayed: 20 per page.
- Pagination was successfully tested.
- The Next button successfully loads the following page.

The response size after the fix was not recorded.

## 5. Solution Implemented

The following improvements were made:

1. Added pagination to the admin orders API.
2. Limited results to 20 orders per page.
3. Added Previous and Next buttons to the admin dashboard.
4. Added a database index called `idx_orders_order_date` on the `order_date` column.
5. Updated the JavaScript to load the correct page of orders.

## 6. Prevention Measures

To prevent similar incidents in the future:

- Use pagination when displaying large amounts of data.
- Add database indexes to columns frequently used for sorting and searching.
- Conduct performance testing before releasing new features.
- Monitor API response times.
- Avoid loading unnecessary records.

## 7. Conclusion

The performance issue was successfully addressed by implementing pagination and adding a database index.

The orders API request duration improved from 57 ms to 14.03 ms during testing. The admin dashboard now displays 20 orders per page, making order management more efficient.

The incident demonstrated the importance of database optimisation, performance testing and effective incident management.